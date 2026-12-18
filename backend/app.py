import sqlite3
import secrets
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

import json
import os
import re
import time

import urllib.request
import urllib.error
import urllib.parse

from dotenv import load_dotenv
from google import genai
from flask import Flask, jsonify, request
from flask_cors import CORS
from pypdf import PdfReader
from docx import Document
from groq import Groq


app = Flask(__name__)
CORS(app)

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

# ==========================================
# VERVUE - SQLITE DATABASE AND AUTHENTICATION
# ==========================================

DATABASE = os.path.join(os.path.dirname(__file__), "vervue.db")


def get_db():
    connection = sqlite3.connect(DATABASE)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    connection = get_db()

    connection.executescript("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS user_sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            token TEXT UNIQUE NOT NULL,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS resume_analyses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            filename TEXT,
            score INTEGER,
            skills TEXT,
            analysis TEXT,
            created_at TEXT NOT NULL,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS assessment_results (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          category TEXT NOT NULL,
          difficulty TEXT NOT NULL,
          total_questions INTEGER NOT NULL,
          correct_answers INTEGER NOT NULL,
          attempted_questions INTEGER NOT NULL,
          accuracy REAL NOT NULL,
          score_percentage REAL NOT NULL,
          performance TEXT,
          result_details TEXT,
          created_at TEXT NOT NULL,
          FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS interview_results (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          role TEXT NOT NULL,
          difficulty TEXT NOT NULL,
          interview_type TEXT NOT NULL,
          total_questions INTEGER NOT NULL,
          overall_score REAL NOT NULL,
          performance TEXT,
          answers_json TEXT NOT NULL,
          report_json TEXT NOT NULL,
          created_at TEXT NOT NULL,
          FOREIGN KEY (user_id) REFERENCES users(id)
        );
    """)

    connection.commit()
    connection.close()


 
def get_logged_in_user():
    auth_header = request.headers.get("Authorization", "")

    if not auth_header.startswith("Bearer "):
        return None

    token = auth_header.replace("Bearer ", "", 1).strip()

    if not token:
        return None

    connection = get_db()

    try:
        user = connection.execute("""
            SELECT
                users.id,
                users.name,
                users.email,
                users.created_at
            FROM user_sessions
            JOIN users ON users.id = user_sessions.user_id
            WHERE user_sessions.token = ?
        """, (token,)).fetchone()

        return user

    finally:
        connection.close()




@app.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not email or not password:
        return jsonify({"error": "All fields are required."}), 400

    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return jsonify({"error": "Please enter a valid email address."}), 400

    if len(password) < 8:
        return jsonify({"error": "Password must contain at least 8 characters."}), 400

    connection = get_db()

    try:
        cursor = connection.execute("""
            INSERT INTO users (name, email, password, created_at)
            VALUES (?, ?, ?, ?)
        """, (
            name,
            email,
            generate_password_hash(password),
            datetime.now().isoformat()
        ))

        user_id = cursor.lastrowid
        token = secrets.token_urlsafe(32)

        connection.execute("""
            INSERT INTO user_sessions (user_id, token, created_at)
            VALUES (?, ?, ?)
        """, (user_id, token, datetime.now().isoformat()))

        connection.commit()

        return jsonify({
            "message": "Account created successfully.",
            "token": token,
            "user": {
                "id": user_id,
                "name": name,
                "email": email
            }
        }), 201

    except sqlite3.IntegrityError:
        return jsonify({"error": "An account with this email already exists."}), 409

    finally:
        connection.close()


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    connection = get_db()

    user = connection.execute("""
        SELECT * FROM users WHERE email = ?
    """, (email,)).fetchone()

    if not user or not check_password_hash(user["password"], password):
        connection.close()
        return jsonify({"error": "Invalid email or password."}), 401

    token = secrets.token_urlsafe(32)

    connection.execute("""
        INSERT INTO user_sessions (user_id, token, created_at)
        VALUES (?, ?, ?)
    """, (user["id"], token, datetime.now().isoformat()))

    connection.commit()
    connection.close()

    return jsonify({
        "message": "Login successful.",
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"]
        }
    })


@app.route("/me", methods=["GET"])
def get_profile():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    return jsonify({
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "created_at": user["created_at"]
        }
    })


@app.route("/logout", methods=["POST"])
def logout():
    auth_header = request.headers.get("Authorization", "")
    token = auth_header.replace("Bearer ", "", 1).strip()

    if token:
        connection = get_db()
        connection.execute(
            "DELETE FROM user_sessions WHERE token = ?",
            (token,)
        )
        connection.commit()
        connection.close()

    return jsonify({"message": "Logged out successfully."})


# Create database tables automatically when the backend starts.
init_db()




load_dotenv()

# VERVUE AI provider configuration
GROQ_MODEL = "openai/gpt-oss-20b"
GEMINI_MODEL = "gemini-3.5-flash"
FALLBACK_GEMINI_MODEL = "gemini-3.1-flash-lite"

_groq_client = None
_gemini_client = None


def get_groq_client():
    """Create the Groq client only when it is needed."""
    global _groq_client

    if _groq_client is None:
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise ValueError("Groq API key not found. Check GROQ_API_KEY in backend/.env.")
        _groq_client = Groq(api_key=api_key)

    return _groq_client


def get_gemini_client():
    """Create the Gemini client only when fallback is needed."""
    global _gemini_client

    if _gemini_client is None:
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("Gemini API key not found. Check GEMINI_API_KEY in backend/.env.")
        _gemini_client = genai.Client(api_key=api_key)

    return _gemini_client


def generate_groq_json(prompt, max_output_tokens=2048):
    """Generate a JSON response using Groq."""
    client = get_groq_client()

    response = client.chat.completions.create(
        model=GROQ_MODEL,
        messages=[
            {
                "role": "system",
                "content": "You are VERVUE's interview AI. Follow the user's instructions and return valid JSON only."
            },
            {"role": "user", "content": prompt}
        ],
        temperature=0.3,
        max_completion_tokens=max_output_tokens,
        response_format={"type": "json_object"}
    )

    content = response.choices[0].message.content
    if not content:
        raise ValueError("Groq returned an empty response.")

    try:
        return json.loads(content)
    except json.JSONDecodeError as error:
        print("Groq returned invalid JSON:")
        print(content)
        raise ValueError("Groq returned incomplete JSON.") from error


def generate_gemini_fallback_json(prompt, max_output_tokens=2048, model=None):
    """Try Gemini models after Groq is unavailable or returns an error."""
    client = get_gemini_client()

    requested_model = model or GEMINI_MODEL
    fallback_model = (
        FALLBACK_GEMINI_MODEL
        if requested_model != FALLBACK_GEMINI_MODEL
        else GEMINI_MODEL
    )

    last_error = None

    for current_model in [requested_model, fallback_model]:
        for attempt in range(2):
            try:
                print(f"Trying Gemini fallback model: {current_model}")

                response = client.models.generate_content(
                    model=current_model,
                    contents=prompt,
                    config={
                        "response_mime_type": "application/json",
                        "temperature": 0.3,
                        "max_output_tokens": max_output_tokens
                    }
                )

                if not response.text:
                    raise ValueError("Gemini returned an empty response.")

                try:
                    return json.loads(response.text)
                except json.JSONDecodeError as error:
                    print("Gemini returned invalid JSON:")
                    print(response.text)
                    raise ValueError("Gemini returned incomplete JSON.") from error

            except Exception as error:
                last_error = error
                message = str(error).lower()

                temporary_error = any(term in message for term in [
                    "503", "unavailable", "high demand", "overloaded",
                    "500", "502", "504", "internal server error",
                    "deadline exceeded", "invalid json",
                    "incomplete json", "empty response"
                ])

                if not temporary_error:
                    break

                print(
                    f"Temporary Gemini error on {current_model}, "
                    f"attempt {attempt + 1}: {error}"
                )

                if attempt == 0:
                    time.sleep(1)

    if last_error:
        raise last_error
    raise RuntimeError("Gemini fallback could not generate a response.")


def generate_gemini_json(prompt, max_output_tokens=2048, model=None):
    """
    Backward-compatible AI function used by the existing routes.
    Groq is tried first; Gemini is used automatically if Groq fails.
    """
    groq_error = None

    try:
        print(f"Trying primary AI provider: Groq ({GROQ_MODEL})")
        result = generate_groq_json(prompt, max_output_tokens)
        print("AI response generated successfully with Groq.")
        return result
    except Exception as error:
        groq_error = error
        print("\n========== GROQ ERROR ==========")
        print(type(error).__name__)
        print(str(error))
        print("Switching to Gemini fallback...")
        print("================================\n")

    try:
        result = generate_gemini_fallback_json(
            prompt,
            max_output_tokens=max_output_tokens,
            model=model
        )
        print("AI response generated successfully with Gemini fallback.")
        return result
    except Exception as gemini_error:
        raise RuntimeError(
            "Both AI providers failed. "
            f"Groq: {type(groq_error).__name__}: {groq_error} | "
            f"Gemini: {type(gemini_error).__name__}: {gemini_error}"
        ) from gemini_error






def analyze_resume_text(text):

    resume = text.lower()
    words = text.split()
    word_count = len(words)

    # ----------------------------------
    # 1. IDENTIFY TECHNICAL SKILLS
    # ----------------------------------

    skill_list = [
        "python", "java", "c++", "c", "c#", "javascript",
        "typescript", "html", "css", "react", "node.js",
        "flask", "django", "sql", "mysql", "mongodb",
        "machine learning", "artificial intelligence",
        "cybersecurity", "networking", "git", "github",
        "linux", "cloud computing", "aws", "azure",
        "docker", "kubernetes", "php", "bootstrap",
        "express.js", "postgresql", "firebase",
        "data structures", "data analysis"
    ]

    identified_skills = [
        skill for skill in skill_list
        if re.search(r"(?<!\w)" + re.escape(skill) + r"(?!\w)", resume)
    ]

    # ----------------------------------
    # 2. CHECK RESUME SECTIONS
    # ----------------------------------

    sections = {
        "Professional Summary": [
            "summary", "professional summary", "career objective",
            "objective", "profile"
        ],
        "Education": [
            "education", "academic background", "academic qualification"
        ],
        "Technical Skills": [
            "technical skills", "skills", "technologies"
        ],
        "Projects": [
            "projects", "project experience", "academic projects"
        ],
        "Experience": [
            "experience", "work experience", "internship",
            "employment"
        ],
        "Certifications": [
            "certifications", "certificates", "courses"
        ]
    }

    found_sections = []
    missing_sections = []

    for section, keywords in sections.items():
        if any(keyword in resume for keyword in keywords):
            found_sections.append(section)
        else:
            missing_sections.append(section)

    # Experience and certifications are optional,
    # especially for freshers.
    core_sections = [
        "Professional Summary",
        "Education",
        "Technical Skills",
        "Projects"
    ]

    missing_core_sections = [
        section for section in core_sections
        if section not in found_sections
    ]

    optional_sections_missing = [
        section for section in ["Experience", "Certifications"]
        if section in missing_sections
    ]

    # ----------------------------------
    # 3. CONTACT INFORMATION CHECKS
    # ----------------------------------

    email_found = bool(
        re.search(
            r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b",
            text
        )
    )

    phone_found = bool(
        re.search(
            r"(?<!\d)(?:\+?\d{1,3}[\s.-]?)?(?:\d[\s.-]?){9,12}(?!\d)",
            text
        )
    )

    linkedin_found = bool(
        re.search(r"linkedin\.com", resume)
    )

    github_found = bool(
        re.search(r"github\.com", resume)
    )

    portfolio_found = bool(
        re.search(
            r"portfolio|personal website|website|behance\.net|dribbble\.com",
            resume
        )
    )

    online_presence_found = github_found or portfolio_found

    contact_checks = {
        "Email": email_found,
        "Phone": phone_found,
        "LinkedIn": linkedin_found,
        "GitHub": github_found,
        "Portfolio / Website": portfolio_found
    }

    # ----------------------------------
    # 4. CONTENT QUALITY CHECKS
    # ----------------------------------

    action_words = [
        "developed", "created", "designed", "implemented",
        "managed", "built", "improved", "achieved",
        "analyzed", "automated", "led", "optimized",
        "maintained", "tested", "deployed", "integrated",
        "organized", "configured", "delivered"
    ]

    action_verbs_found = [
        word for word in action_words
        if re.search(r"\b" + re.escape(word) + r"\b", resume)
    ]

    action_verb_count = sum(
        len(re.findall(r"\b" + re.escape(word) + r"\b", resume))
        for word in action_words
    )

    measurable_pattern = (
        r"\b\d+(?:\.\d+)?\s*%|"
        r"\b\d+\+?\s*(?:users|clients|projects|hours|days|"
        r"months|years|records|employees|customers)\b|"
        r"\b(?:increased|decreased|reduced|improved|"
        r"saved|generated)\b.{0,50}\b\d+"
    )

    measurable_matches = re.findall(
        measurable_pattern, resume
    )

    measurable_count = len(measurable_matches)

    vague_phrases = [
        "responsible for",
        "worked on",
        "helped with",
        "tasked with",
        "involved in",
        "good communication skills",
        "hardworking individual",
        "team player"
    ]

    vague_phrases_found = [
        phrase for phrase in vague_phrases
        if phrase in resume
    ]

    # Basic check for project technologies.
    project_technology_found = (
        "Projects" in found_sections and len(identified_skills) > 0
    )

    # ----------------------------------
    # 5. DATE AND RESUME LENGTH CHECKS
    # ----------------------------------

    date_found = bool(
        re.search(
            r"\b(?:19|20)\d{2}\b|"
            r"\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)"
            r"[a-z]*\.?\s+(?:19|20)?\d{2}\b",
            resume
        )
    )

    if word_count < 150:
        length_score = 5
        length_feedback = "Your resume appears quite short. Consider adding relevant details."
    elif word_count <= 800:
        length_score = 10
        length_feedback = "Your resume has a reasonable text length."
    else:
        length_score = 7
        length_feedback = "Your resume is lengthy. Consider removing repetitive information."

    # ----------------------------------
    # 6. SCORE CALCULATION OUT OF 100
    # ----------------------------------

    contact_score = (
        (5 if email_found else 0) +
        (5 if phone_found else 0) +
        (5 if linkedin_found else 0) +
        (5 if online_presence_found else 0)
    )

    skill_score = min(len(identified_skills) * 4, 20)

    section_score = sum(
        5 for section in core_sections
        if section in found_sections
    )

    action_score = min(action_verb_count * 2, 10)

    measurable_score = min(measurable_count * 5, 10)

    project_score = 10 if project_technology_found else 0

    content_score = (
        action_score +
        measurable_score +
        project_score
    )

    total_score = (
        contact_score +
        skill_score +
        section_score +
        content_score +
        length_score
    )

    # ----------------------------------
    # 7. GENERATE STRENGTHS
    # ----------------------------------

    strengths = []

    if email_found and phone_found:
        strengths.append("Your basic contact information is available.")

    if linkedin_found:
        strengths.append("Your LinkedIn profile is included.")

    if identified_skills:
        strengths.append(
            "Technical skills identified: "
            + ", ".join(identified_skills)
        )

    if "Education" in found_sections:
        strengths.append("Your educational background is included.")

    if "Projects" in found_sections:
        strengths.append("Your resume includes project experience.")

    if action_verb_count > 0:
        strengths.append("Action-oriented language is used in your resume.")

    if measurable_count > 0:
        strengths.append("Your resume includes measurable information or achievements.")

    if not strengths:
        strengths.append(
            "Your resume text was extracted successfully. "
            "Add more structured details to improve your profile."
        )

    # ----------------------------------
    # 8. GENERATE SUGGESTIONS
    # ----------------------------------

    suggestions = []

    if not email_found:
        suggestions.append("Add a valid professional email address.")

    if not phone_found:
        suggestions.append("Add a contact phone number.")

    if not linkedin_found:
        suggestions.append("Consider adding your LinkedIn profile.")

    if not online_presence_found:
        suggestions.append("Add your GitHub profile or portfolio if available.")

    if missing_core_sections:
        suggestions.append(
            "Consider adding these important sections: "
            + ", ".join(missing_core_sections)
        )

    if len(identified_skills) < 5:
        suggestions.append(
            "Highlight more relevant technical skills that you genuinely possess."
        )

    if action_verb_count < 3:
        suggestions.append(
            "Use stronger action verbs to describe your work and project contributions."
        )

    if measurable_count == 0:
        suggestions.append(
            "Include measurable results, numbers or outcomes wherever possible."
        )

    if vague_phrases_found:
        suggestions.append(
            "Replace vague phrases such as "
            + ", ".join(vague_phrases_found)
            + " with specific descriptions."
        )

    if not date_found:
        suggestions.append(
            "Check whether relevant education, project or experience dates are included."
        )

    suggestions.append(length_feedback)

    # ----------------------------------
    # 9. PERSONALIZED RECOMMENDATIONS
    # ----------------------------------

    recommendations = []

    def add_recommendation(title, priority, description):
        recommendations.append({
            "title": title,
            "priority": priority,
            "description": description
        })

    if not email_found or not phone_found:
        add_recommendation(
            "Complete Your Contact Information",
            "High",
            "Make sure employers can contact you by including a valid email address and phone number."
        )

    if missing_core_sections:
        add_recommendation(
            "Complete Important Resume Sections",
            "High",
            "Consider adding: " + ", ".join(missing_core_sections) +
            ". These sections help employers understand your profile."
        )

    if len(identified_skills) < 5:
        add_recommendation(
            "Highlight Relevant Technical Skills",
            "Medium",
            "Include relevant programming languages, tools and technologies you genuinely know."
        )

    if not linkedin_found:
        add_recommendation(
            "Add Your LinkedIn Profile",
            "Medium",
            "Include your LinkedIn profile URL to help recruiters learn more about your professional background."
        )

    if not online_presence_found:
        add_recommendation(
            "Showcase Your Work Online",
            "Medium",
            "Consider adding a GitHub profile or portfolio to demonstrate your projects and practical skills."
        )

    if action_verb_count < 3:
        add_recommendation(
            "Use Stronger Action Verbs",
            "High",
            "Start project and experience descriptions with words such as developed, designed, implemented and improved."
        )

    if measurable_count == 0:
        add_recommendation(
            "Include Measurable Achievements",
            "Medium",
            "Where possible, add numbers, percentages or results that demonstrate the impact of your work."
        )

    if vague_phrases_found:
        add_recommendation(
            "Improve Vague Descriptions",
            "Medium",
            "Replace general phrases with clear explanations of what you actually did and which tools you used."
        )

    if "Projects" in found_sections and not project_technology_found:
        add_recommendation(
            "Mention Project Technologies",
            "High",
            "List the programming languages, frameworks and tools used in each project."
        )

    if not date_found:
        add_recommendation(
            "Add Relevant Dates",
            "Low",
            "Include appropriate dates for your education, projects, internships or employment."
        )

    if word_count > 800:
        add_recommendation(
            "Improve Resume Conciseness",
            "Medium",
            "Remove repeated information and keep descriptions focused on relevant achievements."
        )

    if word_count < 150:
        add_recommendation(
            "Add More Relevant Details",
            "Medium",
            "Expand your resume with meaningful information about your education, skills and projects."
        )

    if not recommendations:
        add_recommendation(
            "Keep Your Resume Updated",
            "Low",
            "Your resume covers the main checks. Continue updating it as you gain skills and experience."
        )

    # ----------------------------------
    # 10. RETURN ANALYSIS RESULTS
    # ----------------------------------

    return {
        "score": total_score,

        "score_breakdown": {
            "Contact Details": {
                "score": contact_score,
                "maximum": 20
            },
            "Technical Skills": {
                "score": skill_score,
                "maximum": 20
            },
            "Core Resume Sections": {
                "score": section_score,
                "maximum": 20
            },
            "Content Quality": {
                "score": content_score,
                "maximum": 30
            },
            "Resume Length": {
                "score": length_score,
                "maximum": 10
            }
        },

        "skills": identified_skills,

        "found_sections": found_sections,
        "missing_sections": missing_sections,
        "missing_core_sections": missing_core_sections,
        "optional_sections_missing": optional_sections_missing,

        "contact_checks": contact_checks,

        "quality_checks": {
            "action_verbs_count": action_verb_count,
            "action_verbs_found": action_verbs_found,
            "measurable_achievements_count": measurable_count,
            "vague_phrases_found": vague_phrases_found,
            "project_technologies_found": project_technology_found,
            "dates_found": date_found,
            "word_count": word_count
        },

        "strengths": strengths,
        "suggestions": suggestions,
        "recommendations": recommendations
    }


@app.route("/")
def home():
    return jsonify({
        "message": "VERVUE Backend is running successfully!",
        "status": "active"
    })


@app.route("/analyze-resume", methods=["POST"])
def analyze_resume():

    if "resume" not in request.files:
        return jsonify({"error": "No resume uploaded"}), 400

    file = request.files["resume"]

    if not file.filename:
        return jsonify({"error": "No file selected"}), 400

    filename = file.filename.lower()

    try:
        if filename.endswith(".pdf"):
            reader = PdfReader(file.stream)
            resume_text = "\n".join(
                page.extract_text() or "" for page in reader.pages
            )

        elif filename.endswith(".docx"):
            document = Document(file.stream)
            resume_text = "\n".join(
                paragraph.text for paragraph in document.paragraphs
            )

        else:
            return jsonify({
                "error": "Only PDF and DOCX files are supported"
            }), 400

        if not resume_text.strip():
            return jsonify({
                "error": "No readable text found in the resume"
            }), 400

        analysis = analyze_resume_text(resume_text)


        # Save analysis when the candidate is logged in.
        user = get_logged_in_user()

        if user:
            connection = get_db()

            connection.execute("""
                INSERT INTO resume_analyses
                (user_id, filename, score, skills, analysis, created_at)
                VALUES (?, ?, ?, ?, ?, ?)
            """, (
                user["id"],
                file.filename,
                analysis["score"],
                json.dumps(analysis["skills"]),
                json.dumps(analysis),
                datetime.now().isoformat()
            ))

            connection.commit()
            connection.close()


        return jsonify({
            "message": "Resume analyzed successfully!",
            "filename": file.filename,
            "extracted_text": resume_text,
            "analysis": analysis
        })

    except Exception as e:
        print("Resume analysis error:", e)
        return jsonify({
            "error": "Unable to read this resume. Please try another file."
        }), 400




@app.route("/resume-history", methods=["GET"])
def resume_history():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        rows = connection.execute("""
            SELECT id, filename, score, skills, created_at
            FROM resume_analyses
            WHERE user_id = ?
            ORDER BY id DESC
        """, (user["id"],)).fetchall()

        return jsonify({
            "history": [
                {
                    "id": row["id"],
                    "filename": row["filename"],
                    "score": row["score"],
                    "skills": json.loads(row["skills"] or "[]"),
                    "created_at": row["created_at"]
                }
                for row in rows
            ]
        })

    finally:
        connection.close()


@app.route("/save-assessment", methods=["POST"])
def save_assessment():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    data = request.get_json(silent=True) or {}

    try:
        category = str(data.get("category", "")).strip()
        difficulty = str(data.get("difficulty", "")).strip()

        total = int(data.get("total_questions", 0))
        correct = int(data.get("correct_answers", 0))
        attempted = int(data.get("attempted_questions", 0))

        accuracy = float(data.get("accuracy", 0))
        percentage = float(data.get("score_percentage", 0))
        performance = str(data.get("performance", ""))

        if not category or not difficulty:
            return jsonify({"error": "Category and difficulty are required."}), 400

        if total <= 0 or not (0 <= correct <= total):
            return jsonify({"error": "Invalid assessment score."}), 400

        if not (0 <= attempted <= total) or correct > attempted:
            return jsonify({"error": "Invalid attempted question count."}), 400

        if not (0 <= accuracy <= 100 and 0 <= percentage <= 100):
            return jsonify({"error": "Invalid percentage."}), 400

    except (ValueError, TypeError):
        return jsonify({"error": "Invalid assessment data."}), 400

    connection = get_db()

    try:
        cursor = connection.execute("""
            INSERT INTO assessment_results (
                user_id, category, difficulty, total_questions,
                correct_answers, attempted_questions, accuracy,
                score_percentage, performance, result_details, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            user["id"],
            category,
            difficulty,
            total,
            correct,
            attempted,
            accuracy,
            percentage,
            performance,
            json.dumps(data.get("category_breakdown", {})),
            datetime.now().isoformat()
        ))

        connection.commit()

        return jsonify({
            "message": "Assessment result saved successfully.",
            "assessment_id": cursor.lastrowid
        }), 201

    finally:
        connection.close()


@app.route("/assessment-history", methods=["GET"])
def assessment_history():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        rows = connection.execute("""
            SELECT *
            FROM assessment_results
            WHERE user_id = ?
            ORDER BY id DESC
        """, (user["id"],)).fetchall()

        return jsonify({
            "history": [
                {
                    "id": row["id"],
                    "category": row["category"],
                    "difficulty": row["difficulty"],
                    "total_questions": row["total_questions"],
                    "correct_answers": row["correct_answers"],
                    "attempted_questions": row["attempted_questions"],
                    "accuracy": row["accuracy"],
                    "score_percentage": row["score_percentage"],
                    "performance": row["performance"],
                    "created_at": row["created_at"]
                }
                for row in rows
            ]
        })


    finally:
        connection.close()




# ==========================================
# VERVUE - AI MOCK INTERVIEW
# ==========================================

INTERVIEW_ROLES = [
    "Software Developer",
    "Frontend Developer",
    "Backend Developer",
    "Python Developer",
    "Cybersecurity Analyst",
    "General Fresher Interview"
]



def get_ai_error(error):
    print("\n========== AI PROVIDER ERROR ==========")
    print(type(error).__name__)
    print(str(error))
    print("=======================================\n")

    message = str(error).lower()

    if "api_key_invalid" in message or "invalid api key" in message or "unauthorized" in message:
        return "An AI provider API key is invalid. Please check the backend .env file."

    if "quota" in message or "resource_exhausted" in message or "rate_limit" in message or "429" in message:
        return "AI provider limits have been reached. Please try again later."

    if "503" in message or "unavailable" in message or "overloaded" in message:
        return "AI services are temporarily busy. Please try again in a moment."

    return f"AI service error: {type(error).__name__}: {error}"



@app.route("/generate-interview", methods=["POST"])
def generate_interview():
    data = request.get_json(silent=True) or {}

    role = data.get("role", "").strip()
    level = data.get("level", "Medium").strip()
    interview_type = data.get("interview_type", "Mixed").strip()
    previous_answers = data.get("previous_answers", [])
    question_number = data.get("target_question_number", 1)

    if role not in INTERVIEW_ROLES:
        return jsonify({"error": "Please select a valid interview role."}), 400

    try:
        question_number = int(question_number)
        question_number = max(1, min(question_number, 15))
    except (ValueError, TypeError):
        question_number = 1

    if not isinstance(previous_answers, list):
        previous_answers = []

    previous_context = json.dumps(
        [
            {
                "question": item.get("question", ""),
                "answer": item.get("answer", ""),
                "score": (item.get("evaluation") or {}).get("score", 0)
            }
            for item in previous_answers[-5:]
            if isinstance(item, dict)
        ],
        ensure_ascii=False
    )

    prompt = f"""
You are an expert adaptive interviewer for VERVUE.

Generate exactly ONE new interview question.

Candidate role: {role}
Interview type: {interview_type}
Starting difficulty: {level}
Question number: {question_number} of 15.

Previous interview context:
{previous_context}

Adaptive difficulty instructions:
- Use the starting difficulty for the first question.
- If recent answers show strong understanding, make the next question slightly more challenging.
- If recent answers show difficulty, simplify the next question appropriately.
- Keep the question within the selected role and interview type.
- Do not repeat previous questions.
- Keep questions realistic, concise and suitable for the candidate.
- Do not reveal the answer or provide hints.
- For HR interviews, focus on behaviour, communication and career goals.
- For Technical interviews, focus on technical knowledge and problem-solving.
- For Mixed interviews, balance technical and HR questions.

Return valid JSON only:
{{
    "questions": [
        {{
            "id": {question_number},
            "question": "One interview question",
            "type": "Technical"
        }}
    ]
}}

Allowed types: Introduction, Technical, Practical, Scenario-based, Behavioral.
"""

    try:
        result = generate_gemini_json(
            prompt,
            max_output_tokens=700,
            model="gemini-3.1-flash-lite"
        )

        questions = result.get("questions", [])

        if not isinstance(questions, list) or len(questions) != 1:
            return jsonify({
                "error": "Unable to generate the next question. Please retry."
            }), 502

        item = questions[0]

        if not isinstance(item, dict) or not item.get("question"):
            return jsonify({
                "error": "The generated question was incomplete. Please retry."
            }), 502

        question = {
            "id": question_number,
            "question": str(item["question"]),
            "type": str(item.get("type", "Technical"))
        }

        return jsonify({
            "message": "Interview question generated successfully.",
            "role": role,
            "level": level,
            "question": question,
            "questions": [question]
        })

    except Exception as e:
        return jsonify({"error": get_ai_error(e)}), 500



@app.route("/evaluate-answer", methods=["POST"])
def evaluate_answer():

    data = request.get_json(silent=True) or {}

    role = data.get("role", "").strip()
    question = data.get("question", "").strip()
    answer = data.get("answer", "").strip()
    interview_type = data.get("interview_type", "Mixed")

    if role not in INTERVIEW_ROLES:
        return jsonify({"error": "Invalid interview role."}), 400

    if not question or not answer:
        return jsonify({
            "error": "Both interview question and answer are required."
        }), 400

    if len(answer) > 10000:
        return jsonify({
            "error": "Your answer is too long. Please shorten it."
        }), 400

    prompt = f"""
You are a professional interview evaluator for VERVUE.

Evaluate this candidate's answer fairly.

Role: {role}
Interview type: {interview_type}
Question: {question}
Candidate answer: {answer}

Evaluate:
- Relevance and correctness.
- Clarity and completeness.
- Technical accuracy where applicable.
- Suitability for the candidate's level.

Rules:
- Score from 0 to 10.
- Be fair to fresher candidates.
- Do not reward unnecessary length.
- Give specific, constructive feedback.
- Keep feedback concise.
- Provide exactly 2 strengths and 2 improvements.
- Keep the sample answer under 100 words.

Return valid JSON only:

{{
"score": 7,
"feedback": "Brief and useful overall feedback.",
"strengths": [
"Specific strength 1",
"Specific strength 2"
],
"improvements": [
"Specific improvement 1",
"Specific improvement 2"
],
"sample_answer": "A concise improved example answer."
}}
"""

    try:
        result = generate_gemini_json(
    prompt,
    max_output_tokens=1500,
    model="gemini-3.1-flash-lite"
)

        score = max(0, min(10, int(result.get("score", 0))))

        return jsonify({
            "message": "Answer evaluated successfully.",
            "evaluation": {
                "score": score,
                "feedback": str(result.get("feedback", "")),
                "strengths": result.get("strengths", []),
                "improvements": result.get("improvements", []),
                "sample_answer": str(result.get("sample_answer", ""))
            }
        })

    except Exception as e:
        return jsonify({"error": get_ai_error(e)}), 500


@app.route("/generate-interview-report", methods=["POST"])
def generate_interview_report():

    data = request.get_json(silent=True) or {}

    role = data.get("role", "").strip()
    level = data.get("level", "Medium")
    interview_type = data.get("interview_type", "Mixed")
    answers = data.get("answers", [])

    if role not in INTERVIEW_ROLES:
        return jsonify({"error": "Invalid interview role."}), 400

    if not isinstance(answers, list) or not answers:
        return jsonify({
            "error": "Interview answers are required to generate a report."
        }), 400

    if len(answers) > 15:
        return jsonify({
            "error": "Too many answers submitted."
        }), 400

    prompt = f"""
You are a professional interview performance analyst for VERVUE.

Prepare a final mock interview performance report.

Role: {role}
Candidate level: {level}
Interview type: {interview_type}

 Candidate's questions, answers and individual evaluations:
 {json.dumps(answers, ensure_ascii=False)}

 Evaluate the overall performance fairly.

 Return ONLY valid JSON in this exact structure:

 {{
    "overall_score": 75,
    "performance": "Good",
    "summary": "A short summary of the candidate's performance.",
    "strengths": [
        "Strength identified from the interview."
    ],
    "areas_to_improve": [
        "Area that needs improvement."
    ],
    "recommendations": [
        "Practical recommendation for future interviews."
    ]
 }}

 Rules:
 - overall_score must be an integer from 0 to 100.
 - Base the report on the submitted answers.
 - Do not invent achievements or skills.
 - Keep feedback constructive and suitable for freshers.
 - Consider the selected interview type and candidate level when preparing the report.
 """

    try:
        result = generate_gemini_json(prompt, max_output_tokens=1200)

        score = max(0, min(100, int(result.get("overall_score", 0))))

        return jsonify({
            "message": "Interview report generated successfully.",
            "report": {
                "overall_score": score,
                "performance": str(result.get("performance", "")),
                "summary": str(result.get("summary", "")),
                "strengths": result.get("strengths", []),
                "areas_to_improve": result.get("areas_to_improve", []),
                "recommendations": result.get("recommendations", [])
            }
        })

    except Exception as e:
        return jsonify({"error": get_ai_error(e)}), 500



@app.route("/save-interview", methods=["POST"])
def save_interview():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    data = request.get_json(silent=True) or {}

    role = str(data.get("role", "")).strip()
    difficulty = str(data.get("difficulty", "Medium")).strip()
    interview_type = str(data.get("interview_type", "Mixed")).strip()
    answers = data.get("answers")
    report = data.get("report")

    if not role or not isinstance(answers, list) or not answers:
        return jsonify({"error": "Interview details are incomplete."}), 400

    if len(answers) > 15 or not isinstance(report, dict):
        return jsonify({"error": "Invalid interview report data."}), 400

    try:
        overall_score = float(report.get("overall_score", 0))

        if not 0 <= overall_score <= 100:
            raise ValueError()

    except (ValueError, TypeError):
        return jsonify({"error": "Invalid interview score."}), 400

    connection = get_db()

    try:
        cursor = connection.execute("""
            INSERT INTO interview_results (
                user_id, role, difficulty, interview_type,
                total_questions, overall_score, performance,
                answers_json, report_json, created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            user["id"],
            role,
            difficulty,
            interview_type,
            len(answers),
            overall_score,
            str(report.get("performance", "")),
            json.dumps(answers, ensure_ascii=False),
            json.dumps(report, ensure_ascii=False),
            datetime.now().isoformat()
        ))

        connection.commit()

        return jsonify({
            "message": "Interview result saved successfully.",
            "interview_id": cursor.lastrowid
        }), 201

    finally:
        connection.close()


@app.route("/interview-history", methods=["GET"])
def interview_history():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        rows = connection.execute("""
            SELECT *
            FROM interview_results
            WHERE user_id = ?
            ORDER BY id DESC
        """, (user["id"],)).fetchall()

        return jsonify({
            "history": [
                {
                    "id": row["id"],
                    "role": row["role"],
                    "difficulty": row["difficulty"],
                    "interview_type": row["interview_type"],
                    "total_questions": row["total_questions"],
                    "overall_score": row["overall_score"],
                    "performance": row["performance"],
                    "created_at": row["created_at"]
                }
                for row in rows
            ]
        })

    finally:
        connection.close()


@app.route("/dashboard-summary", methods=["GET"])
def dashboard_summary():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        user_id = user["id"]

        # Count completed activities
        resume_count = connection.execute("""
            SELECT COUNT(*) AS total
            FROM resume_analyses
            WHERE user_id = ?
        """, (user_id,)).fetchone()["total"]

        assessment_count = connection.execute("""
            SELECT COUNT(*) AS total
            FROM assessment_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()["total"]

        interview_count = connection.execute("""
            SELECT COUNT(*) AS total
            FROM interview_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()["total"]

        # Average assessment score
        assessment_average = connection.execute("""
            SELECT AVG(score_percentage) AS average
            FROM assessment_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()["average"]

        # Average interview score
        interview_average = connection.execute("""
            SELECT AVG(overall_score) AS average
            FROM interview_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()["average"]

        # Latest resume score
        latest_resume = connection.execute("""
            SELECT score, filename, created_at
            FROM resume_analyses
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT 1
        """, (user_id,)).fetchone()

        # Recent activities from all three modules
        activities = connection.execute("""
            SELECT *
            FROM (
                SELECT
                    'Resume Analysis' AS activity_type,
                    filename AS title,
                    score AS score,
                    created_at
                FROM resume_analyses
                WHERE user_id = ?

                UNION ALL

                SELECT
                    'Skill Assessment' AS activity_type,
                    category AS title,
                    score_percentage AS score,
                    created_at
                FROM assessment_results
                WHERE user_id = ?

                UNION ALL

                SELECT
                    'AI Mock Interview' AS activity_type,
                    role AS title,
                    overall_score AS score,
                    created_at
                FROM interview_results
                WHERE user_id = ?
            )
            ORDER BY created_at DESC
            LIMIT 10
        """, (user_id, user_id, user_id)).fetchall()

        return jsonify({
            "user": {
                "name": user["name"],
                "email": user["email"]
            },
            "statistics": {
                "resume_analyses": resume_count,
                "skill_assessments": assessment_count,
                "interviews": interview_count,
                "assessment_average": round(assessment_average or 0, 1),
                "interview_average": round(interview_average or 0, 1),
                "latest_resume_score": (
                    latest_resume["score"] if latest_resume else None
                )
            },
            "activities": [
                {
                    "type": row["activity_type"],
                    "title": row["title"],
                    "score": row["score"],
                    "created_at": row["created_at"]
                }
                for row in activities
            ]
        })

    finally:
        connection.close()


@app.route("/progress-summary", methods=["GET"])
def progress_summary():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        user_id = user["id"]

        # Resume performance
        resume = connection.execute("""
            SELECT
                COUNT(*) AS total,
                AVG(score) AS average,
                MAX(score) AS best_score
            FROM resume_analyses
            WHERE user_id = ?
        """, (user_id,)).fetchone()

        # Assessment performance
        assessment = connection.execute("""
            SELECT
                COUNT(*) AS total,
                AVG(score_percentage) AS average,
                MAX(score_percentage) AS best_score
            FROM assessment_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()

        # Interview performance
        interview = connection.execute("""
            SELECT
                COUNT(*) AS total,
                AVG(overall_score) AS average,
                MAX(overall_score) AS best_score
            FROM interview_results
            WHERE user_id = ?
        """, (user_id,)).fetchone()

        # Recent performance across all modules
        performance_history = connection.execute("""
            SELECT *
            FROM (
                SELECT
                    'Resume Analysis' AS module,
                    filename AS title,
                    score,
                    created_at
                FROM resume_analyses
                WHERE user_id = ?

                UNION ALL

                SELECT
                    'Skill Assessment' AS module,
                    category AS title,
                    score_percentage AS score,
                    created_at
                FROM assessment_results
                WHERE user_id = ?

                UNION ALL

                SELECT
                    'AI Mock Interview' AS module,
                    role AS title,
                    overall_score AS score,
                    created_at
                FROM interview_results
                WHERE user_id = ?
            )
            ORDER BY created_at DESC
            LIMIT 20
        """, (user_id, user_id, user_id)).fetchall()

        return jsonify({
            "modules": {
                "resume": {
                    "total": resume["total"] or 0,
                    "average": round(resume["average"] or 0, 1),
                    "best_score": round(resume["best_score"] or 0, 1)
                },
                "assessment": {
                    "total": assessment["total"] or 0,
                    "average": round(assessment["average"] or 0, 1),
                    "best_score": round(assessment["best_score"] or 0, 1)
                },
                "interview": {
                    "total": interview["total"] or 0,
                    "average": round(interview["average"] or 0, 1),
                    "best_score": round(interview["best_score"] or 0, 1)
                }
            },
            "history": [
                {
                    "module": row["module"],
                    "title": row["title"],
                    "score": row["score"],
                    "created_at": row["created_at"]
                }
                for row in performance_history
            ]
        })

    finally:
        connection.close()




# ==========================================
# VERVUE - JOB COMPATIBILITY
# ==========================================

JOB_ROLES = {
    "Python Developer": {
        "skills": ["python", "sql", "flask", "django", "git", "mongodb"],
        "categories": ["Python", "Programming Fundamentals", "Database Management"],
        "interview_roles": ["Python Developer", "Backend Developer"]
    },
    "Frontend Developer": {
        "skills": ["html", "css", "javascript", "typescript", "react", "bootstrap", "git"],
        "categories": ["Web Development", "JavaScript", "Programming Fundamentals"],
        "interview_roles": ["Frontend Developer"]
    },
    "Backend Developer": {
        "skills": ["python", "java", "sql", "mysql", "flask", "django", "node.js", "express.js", "mongodb", "git"],
        "categories": ["Python", "Java", "Database Management", "Programming Fundamentals"],
        "interview_roles": ["Backend Developer", "Software Developer"]
    },
    "Software Developer": {
        "skills": ["python", "java", "c", "c++", "data structures", "sql", "git"],
        "categories": ["Programming Fundamentals", "Python", "Java", "Database Management"],
        "interview_roles": ["Software Developer"]
    },
    "Cybersecurity Analyst": {
        "skills": ["cybersecurity", "networking", "linux", "python", "c", "git"],
        "categories": ["Computer Networks", "Programming Fundamentals", "Python"],
        "interview_roles": ["Cybersecurity Analyst"]
    },
    "Database Developer": {
        "skills": ["sql", "mysql", "postgresql", "mongodb", "python", "java"],
        "categories": ["Database Management", "Programming Fundamentals"],
        "interview_roles": ["Backend Developer", "Software Developer"]
    }
}


@app.route("/job-compatibility", methods=["GET"])
def job_compatibility():
    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    connection = get_db()

    try:
        user_id = user["id"]

        # Get latest resume
        resume = connection.execute("""
            SELECT skills, score, created_at
            FROM resume_analyses
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT 1
        """, (user_id,)).fetchone()

        # Get latest assessment for each category
        assessments = connection.execute("""
            SELECT category, score_percentage, difficulty, created_at
            FROM assessment_results
            WHERE user_id = ?
            ORDER BY id DESC
        """, (user_id,)).fetchall()

        latest_assessments = {}

        for item in assessments:
            category = item["category"].strip().lower()

            if category not in latest_assessments:
                latest_assessments[category] = {
                    "category": item["category"],
                    "score": item["score_percentage"],
                    "difficulty": item["difficulty"],
                    "created_at": item["created_at"]
                }

        # Get latest interview
        interview = connection.execute("""
            SELECT role, overall_score, performance, created_at
            FROM interview_results
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT 1
        """, (user_id,)).fetchone()

        if not resume:
            return jsonify({
                "has_resume": False,
                "message": "Please complete Resume Analyzer first.",
                "role_matches": []
            })

        try:
            resume_skills = json.loads(resume["skills"] or "[]")
        except (json.JSONDecodeError, TypeError):
            resume_skills = []

        candidate_skills = {
            str(skill).strip().lower()
            for skill in resume_skills
            if isinstance(skill, str)
        }

        assessment_data = list(latest_assessments.values())

        role_matches = []

        for role, requirements in JOB_ROLES.items():

            required_skills = requirements["skills"]

            matched_skills = [
                skill for skill in required_skills
                if skill in candidate_skills
            ]

            missing_skills = [
                skill for skill in required_skills
                if skill not in candidate_skills
            ]

            skill_score = (
                len(matched_skills) / len(required_skills) * 70
            )

            # Consider only assessments relevant to this role.
            relevant_assessments = [
                item for item in assessment_data
                if item["category"].strip().lower()
                in [category.lower() for category in requirements["categories"]]
            ]

            assessment_score = 0

            if relevant_assessments:
                average = sum(
                    float(item["score"]) for item in relevant_assessments
                ) / len(relevant_assessments)

                assessment_score = average * 0.20

            # Interview score is considered only when the
            # candidate has interviewed for a related role.
            interview_score = 0

            if interview:
                if interview["role"] in requirements["interview_roles"]:
                    interview_score = (
                        float(interview["overall_score"]) * 0.10
                    )

            # Do not penalize candidates for modules they have
            # not completed. Redistribute the available weights.
            available_weight = 70

            if relevant_assessments:
                available_weight += 20

            if interview and interview["role"] in requirements["interview_roles"]:
                available_weight += 10

            total_score = skill_score + assessment_score + interview_score

            if available_weight > 0:
                match_percentage = round(
                    (total_score / available_weight) * 100
                )
            else:
                match_percentage = 0

            role_matches.append({
                "role": role,
                "match_percentage": match_percentage,
                "matched_skills": matched_skills,
                "missing_skills": missing_skills,
                "total_required_skills": len(required_skills),
                "assessment_used": bool(relevant_assessments),
                "interview_used": (
                    interview is not None
                    and interview["role"] in requirements["interview_roles"]
                )
            })

        role_matches.sort(
            key=lambda item: item["match_percentage"],
            reverse=True
        )

        return jsonify({
            "has_resume": True,
            "candidate": {
                "name": user["name"],
                "resume_score": resume["score"],
                "skills": sorted(candidate_skills),
                "resume_date": resume["created_at"]
            },
            "assessment_summary": assessment_data,
            "interview_summary": (
                {
                    "role": interview["role"],
                    "score": interview["overall_score"],
                    "performance": interview["performance"]
                } if interview else None
            ),
            "role_matches": role_matches,
            "disclaimer": (
                "These are estimated compatibility scores based on "
                "your saved VERVUE data. They are not employer decisions "
                "or guarantees of employment."
            )
        })

    finally:
        connection.close()



# ==========================================
# VERVUE - LIVE JOB DISCOVERY PORTAL
# ==========================================

JOB_CACHE = {}
JOB_CACHE_SECONDS = 300

JOB_SKILL_KEYWORDS = [
    "machine learning",
    "artificial intelligence",
    "deep learning",
    "data science",
    "data analysis",
    "data structures",
    "computer networks",
    "cybersecurity",
    "cloud computing",
    "web development",

    "javascript",
    "typescript",
    "python",
    "java",
    "c++",
    "c#",
    "c",
    "php",
    "ruby",
    "golang",
    "go",
    "kotlin",
    "swift",

    "html",
    "css",
    "react",
    "angular",
    "vue",
    "next.js",
    "bootstrap",
    "tailwind",
    "node.js",
    "express.js",
    "django",
    "flask",
    "spring boot",
    "laravel",
    "wordpress",

    "sql",
    "mysql",
    "postgresql",
    "mongodb",
    "firebase",
    "redis",
    "oracle",

    "git",
    "github",
    "linux",
    "docker",
    "kubernetes",
    "aws",
    "azure",
    "google cloud",
    "jenkins",
    "terraform",

    "rest api",
    "graphql",
    "microservices",
    "api development",
    "testing",
    "selenium",
    "agile",
    "scrum"
]


def make_api_request(url, method="GET", payload=None, headers=None):
    request_headers = {
        "Accept": "application/json",
        "User-Agent": "VERVUE-JobPortal/1.0"
    }

    if headers:
        request_headers.update(headers)

    body = None

    if payload is not None:
        body = json.dumps(payload).encode("utf-8")
        request_headers["Content-Type"] = "application/json"

    req = urllib.request.Request(
        url,
        data=body,
        headers=request_headers,
        method=method
    )

    with urllib.request.urlopen(req, timeout=15) as response:
        return json.loads(response.read().decode("utf-8"))


def format_job_date(value):
    if not value:
        return ""

    raw = str(value).strip()

    try:
        timestamp = float(raw)

        if timestamp > 1000000000000:
            timestamp /= 1000

        if timestamp > 1000000000:
            return datetime.fromtimestamp(timestamp).strftime("%d %b %Y")

    except (ValueError, TypeError, OverflowError, OSError):
        pass

    try:
        parsed = datetime.fromisoformat(raw.replace("Z", "+00:00"))
        return parsed.strftime("%d %b %Y")
    except ValueError:
        return raw


def normalize_job(title, company, location, description,
                  url, source, salary="", job_type="",
                  posted="", logo=""):

    return {
        "title": str(title or "Job Opportunity"),
        "company": str(company or "Company not specified"),
        "location": str(location or "Location not specified"),
        "description": str(description or ""),
        "url": str(url or ""),
        "source": source,
        "salary": str(salary or ""),
        "job_type": str(job_type or ""),
        "posted": format_job_date(posted),
        "logo": str(logo or "")
    }




def skill_found_in_text(skill, text):
    """
    Detect complete technical skill names.
    Avoid false matches such as C inside CSS or C++.
    """

    skill = str(skill).strip().lower()
    text = str(text or "").lower()

    if not skill:
        return False

    patterns = {
        "c": r"(?<![a-z0-9])c(?![a-z0-9+#])",
        "c++": r"(?<![a-z0-9])c\+\+(?![a-z0-9])",
        "c#": r"(?<![a-z0-9])c#(?![a-z0-9])",
        "node.js": r"(?<![a-z0-9])node(?:\.|\s)js(?![a-z0-9])",
        "javascript": r"(?<![a-z0-9])(?:javascript|js)(?![a-z0-9])",
        "typescript": r"(?<![a-z0-9])(?:typescript|ts)(?![a-z0-9])",
        "golang": r"(?<![a-z0-9])(?:golang|go language)(?![a-z0-9])",
        "next.js": r"(?<![a-z0-9])next(?:\.|\s)js(?![a-z0-9])",
        "express.js": r"(?<![a-z0-9])express(?:\.|\s)js(?![a-z0-9])"
    }

    pattern = patterns.get(
        skill,
        r"(?<![a-z0-9])" + re.escape(skill) + r"(?![a-z0-9])"
    )

    return bool(re.search(pattern, text))



def calculate_job_match(job, candidate_skills):

    job_text = (
        str(job.get("title") or "")
        + " "
        + str(job.get("description") or "")
    )

    candidate_skills = {
        str(skill).strip().lower()
        for skill in candidate_skills
        if skill
    }

    required_skills = [
        skill for skill in JOB_SKILL_KEYWORDS
        if skill_found_in_text(skill, job_text)
    ]

    matched = [
        skill for skill in required_skills
        if skill.lower() in candidate_skills
    ]

    missing = [
        skill for skill in required_skills
        if skill.lower() not in candidate_skills
    ]

    if len(required_skills) == 0:
        percentage = None
        match_data_quality = "Insufficient skill information"

    else:
        percentage = round(
            len(matched) / len(required_skills) * 100
        )

        match_data_quality = "Based on detected technical skills"

    job["match_percentage"] = percentage
    job["matched_skills"] = matched
    job["missing_skills"] = missing
    job["required_skills"] = required_skills
    job["detected_skill_count"] = len(required_skills)
    job["match_data_quality"] = match_data_quality

    return job




def fetch_jobsforce_jobs(
    query,
    location,
    job_type="All",
    work_mode="All",
    experience="All"
):
    params = {
        "q": query,
        "per_page": 20,
        "page": 1
    }

    if location and location.strip().lower() not in [
        "india", "all india", "all"
    ]:
        params["city"] = location.strip()

    # Job type
    job_type_map = {
        "Full-time": "full-time",
        "Part-time": "part-time",
        "Internship": "internship",
        "Contract": "contract"
    }

    if job_type in job_type_map:
        params["job_type"] = job_type_map[job_type]

    # Work mode
    work_mode_map = {
        "Remote": "remote",
        "Hybrid": "hybrid",
        "On-site": "onsite"
    }

    if work_mode in work_mode_map:
        params["work_mode"] = work_mode_map[work_mode]

    # Experience
    if experience == "Fresher":
        params["fresher"] = "true"

    elif experience in ["1–3 years", "3–5 years", "5+ years"]:
        experience_map = {
            "1–3 years": 1,
            "3–5 years": 3,
            "5+ years": 5
        }
        params["experience_years"] = experience_map[experience]

    url = (
        "https://jobsforceindia.com/api/public/v1/jobs?"
        + urllib.parse.urlencode(params)
    )

    print("JobsForce request:", params)

    result = make_api_request(url)

    jobs = []

    for item in result.get("results", []):

        hiring = item.get("hiring") or {}
        job_location = item.get("location") or {}
        salary_data = item.get("salary") or {}
        experience_data = item.get("experience") or {}

        company = (
            hiring.get("display")
            or hiring.get("name")
            or "Employer not specified"
        )

        city = job_location.get("city") or ""
        state = job_location.get("state") or ""

        if job_location.get("remote"):
            display_location = "Remote"
            if city or state:
                display_location += " / " + ", ".join(
                    part for part in [city, state] if part
                )
        else:
            display_location = ", ".join(
                part for part in [city, state] if part
            ) or job_location.get("country") or "Location not specified"

        job = normalize_job(
            title=item.get("title"),
            company=company,
            location=display_location,
            description=item.get("summary"),
            url=item.get("url"),
            source="JobsForce India",
            salary=salary_data.get("label") or "",
            job_type=item.get("job_type") or "",
            posted=item.get("posted_date")
        )

        job["apply_url"] = item.get("apply_url") or ""
        job["work_mode"] = item.get("work_mode") or ""
        job["category"] = item.get("category") or ""
        job["experience"] = experience_data.get("label") or ""
        job["fresher_friendly"] = experience_data.get(
            "fresher_friendly", False
        )

        jobs.append(job)

    print("JobsForce jobs returned:", len(jobs))

    return jobs



def fetch_jobicy_jobs(query):

    params = {
        "count": 50,
        "geo": "anywhere",
        "order": "newest"
    }

    if query and len(query.strip()) >= 2:
        params["tag"] = query.strip()

    url = (
        "https://jobicy.com/api/jobs?"
        + urllib.parse.urlencode(params)
    )

    result = make_api_request(url)

    jobs = []

    for item in result.get("jobs", []):

        jobs.append(normalize_job(
            title=item.get("jobTitle"),
            company=item.get("companyName"),
            location=item.get("jobGeo"),
            description=(
                item.get("jobExcerpt")
                or item.get("jobDescription")
            ),
            url=item.get("url"),
            source="Jobicy",
            salary=item.get("annualSalary"),
            job_type=", ".join(item.get("jobType", []))
                if isinstance(item.get("jobType"), list)
                else item.get("jobType", ""),
            posted=item.get("pubDate"),
            logo=item.get("companyLogo")
        ))

    return jobs



def fetch_himalayas_jobs(query):

    params = {
        "country": "IN",
        "sort": "recent",
        "page": 1
    }

    if query and len(query.strip()) >= 2:
        params["q"] = query.strip()

    url = (
        "https://himalayas.app/jobs/api/search?"
        + urllib.parse.urlencode(params)
    )

    result = make_api_request(url)

    jobs = []

    for item in result.get("jobs", []):

        salary = ""

        if item.get("minSalary") or item.get("maxSalary"):
            salary = (
                f'{item.get("minSalary") or ""} - '
                f'{item.get("maxSalary") or ""} '
                f'{item.get("currency") or ""}'
            ).strip()

        # Use only location information supplied by the API.
        raw_location = item.get("location") or ""

        if isinstance(raw_location, dict):
            location = ", ".join(
                str(value)
                for value in [
                    raw_location.get("city"),
                    raw_location.get("region"),
                    raw_location.get("country")
                ]
                if value
            )
        else:
            location = str(raw_location).strip()

        if not location:
            location = "Location not specified"

        job = normalize_job(
            title=item.get("title"),
            company=item.get("companyName"),
            location=location,
            description=(
                item.get("excerpt")
                or item.get("description")
            ),
            url=item.get("applicationLink"),
            source="Himalayas",
            salary=salary,
            job_type=item.get("employmentType"),
            posted=item.get("pubDate"),
            logo=item.get("companyLogo")
        )

        job["work_mode"] = item.get("workMode") or ""
        job["experience"] = item.get("experience") or ""

        jobs.append(job)

    return jobs



@app.route("/job-listings", methods=["GET"])

def job_listings():

    user = get_logged_in_user()

    if not user:
        return jsonify({"error": "Please log in first."}), 401

    query = request.args.get(
        "q", "software developer"
    ).strip()[:100]

    location = request.args.get(
        "location", "India"
    ).strip()[:100]

    job_type = request.args.get(
        "job_type", "All"
    ).strip()

    work_mode = request.args.get(
        "work_mode", "All"
    ).strip()

    experience = request.args.get(
        "experience", "All"
    ).strip()

    if not query:
        query = "software developer"

    # Include filters in cache key so different searches
    # do not return previously cached results.
    cache_key = (
        f'{user["id"]}|{query.lower()}|{location.lower()}|'
        f'{job_type.lower()}|{work_mode.lower()}|{experience.lower()}'
    )

    current_time = time.time()

    cached = JOB_CACHE.get(cache_key)

    if cached and current_time - cached["time"] < JOB_CACHE_SECONDS:
        return jsonify(cached["data"])

    connection = get_db()

    try:
        resume = connection.execute("""
            SELECT skills
            FROM resume_analyses
            WHERE user_id = ?
            ORDER BY id DESC
            LIMIT 1
        """, (user["id"],)).fetchone()

        if resume:
            try:
                candidate_skills = {
                    str(skill).strip().lower()
                    for skill in json.loads(resume["skills"] or "[]")
                }
            except (ValueError, TypeError):
                candidate_skills = set()
        else:
            candidate_skills = set()

    finally:
        connection.close()

    all_jobs = []
    provider_status = {}

    providers = [
        (
            "JobsForce India",
            lambda: fetch_jobsforce_jobs(
                query,
                location,
                job_type,
                work_mode,
                experience
            )
        ),
        (
            "Himalayas",
            lambda: fetch_himalayas_jobs(query)
        )
    ]

    for provider_name, fetch_function in providers:

        try:
            provider_jobs = fetch_function()

            all_jobs.extend(provider_jobs)

            provider_status[provider_name] = {
                "available": True,
                "count": len(provider_jobs)
            }

        except Exception as error:

            print(
                f"{provider_name} job API error:",
                str(error)
            )

            provider_status[provider_name] = {
                "available": False,
                "count": 0,
                "message": "Unable to retrieve listings currently."
            }

    # Remove duplicates across providers.
    unique_jobs = []
    seen_jobs = set()

    for job in all_jobs:

        if not job["url"]:
            continue

        duplicate_key = (
            job["title"].lower().strip(),
            job["company"].lower().strip(),
            job["location"].lower().strip()
        )

        if duplicate_key in seen_jobs:
            continue

        seen_jobs.add(duplicate_key)

        job = calculate_job_match(
            job,
            candidate_skills
        )

        unique_jobs.append(job)

    # Sort jobs by actual skill compatibility.
    unique_jobs.sort(
        key=lambda item: (
            item["match_percentage"] is not None,
            item["match_percentage"] or 0
        ),
        reverse=True
    )

    # Separate recommendations from other search results.
    recommended_jobs = []
    explore_jobs = []

    query_words = {
        word.lower()
        for word in query.split()
        if len(word) > 2
    }

    for job in unique_jobs:

        match_percentage = job.get("match_percentage")

        title_words = {
            word.lower()
            for word in str(job.get("title") or "").split()
        }

        matching_query_words = query_words.intersection(title_words)

        search_relevant = (
            bool(query_words)
            and len(matching_query_words) >= max(
                1, (len(query_words) + 1) // 2
            )
        )

        job["search_relevant"] = search_relevant

        if match_percentage is not None and match_percentage >= 20:
            job["recommendation_reason"] = "Good skill compatibility"
            recommended_jobs.append(job)

        elif match_percentage is None and search_relevant:
            job["recommendation_reason"] = (
                "Relevant to your search; skill match unavailable"
            )
            recommended_jobs.append(job)

        else:
            explore_jobs.append(job)

    response_data = {
        "query": query,
        "location": location,
        "total_jobs": len(recommended_jobs),
        "jobs": recommended_jobs,
        "explore_jobs": explore_jobs,
        "explore_jobs_count": len(explore_jobs),
        "providers": provider_status,
        "disclaimer": (
            "Job listings are retrieved from external providers. "
            "VERVUE compatibility percentages are estimates based "
            "on skills identified in your saved resume."
        )
    }

    JOB_CACHE[cache_key] = {
        "time": current_time,
        "data": response_data
    }

    return jsonify(response_data)


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
