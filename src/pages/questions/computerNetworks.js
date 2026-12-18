const easy = [
  {
    id: "CN-E01",
    question: "What is a computer network?",
    options: ["A group of interconnected devices that communicate", "A single computer without connections", "A programming language", "A type of operating system"],
    answer: 0,
    explanation: "A computer network connects devices to exchange data and share resources."
  },
  {
    id: "CN-E02",
    question: "What does LAN stand for?",
    options: ["Large Area Network", "Local Area Network", "Linked Access Network", "Long Access Node"],
    answer: 1,
    explanation: "LAN stands for Local Area Network."
  },
  {
    id: "CN-E03",
    question: "Which network covers a large geographical area?",
    options: ["PAN", "LAN", "WAN", "CAN"],
    answer: 2,
    explanation: "A Wide Area Network connects devices or networks over large geographical distances."
  },
  {
    id: "CN-E04",
    question: "Which device connects multiple computers within a LAN?",
    options: ["Switch", "Printer", "Scanner", "Keyboard"],
    answer: 0,
    explanation: "A network switch connects devices within a local area network."
  },
  {
    id: "CN-E05",
    question: "Which device forwards packets between different networks?",
    options: ["Hub", "Router", "Repeater", "Modem"],
    answer: 1,
    explanation: "A router forwards packets between networks using network-layer addressing."
  },
  {
    id: "CN-E06",
    question: "How many layers are present in the OSI model?",
    options: ["4", "5", "7", "8"],
    answer: 2,
    explanation: "The OSI reference model consists of seven layers."
  },
  {
    id: "CN-E07",
    question: "Which is the lowest layer of the OSI model?",
    options: ["Network", "Physical", "Data Link", "Transport"],
    answer: 1,
    explanation: "The Physical layer is the first and lowest OSI layer."
  },
  {
    id: "CN-E08",
    question: "Which OSI layer is responsible for routing?",
    options: ["Session", "Network", "Presentation", "Physical"],
    answer: 1,
    explanation: "The Network layer handles logical addressing and routing."
  },
  {
    id: "CN-E09",
    question: "Which OSI layer provides end-to-end communication?",
    options: ["Transport", "Physical", "Data Link", "Presentation"],
    answer: 0,
    explanation: "The Transport layer provides end-to-end transport services between hosts."
  },
  {
    id: "CN-E10",
    question: "Which OSI layer is responsible for data encryption and translation?",
    options: ["Network", "Presentation", "Physical", "Data Link"],
    answer: 1,
    explanation: "The Presentation layer handles data representation, translation, encryption, and compression in the OSI model."
  },
  {
    id: "CN-E11",
    question: "What is the primary function of the Data Link layer?",
    options: ["Framing and node-to-node delivery", "Domain name resolution", "End-to-end application communication", "File compression"],
    answer: 0,
    explanation: "The Data Link layer organizes bits into frames and supports node-to-node delivery."
  },
  {
    id: "CN-E12",
    question: "Which protocol is connection-oriented?",
    options: ["UDP", "TCP", "IP", "ICMP"],
    answer: 1,
    explanation: "TCP establishes a connection and provides reliable, ordered byte-stream delivery."
  },
  {
    id: "CN-E13",
    question: "Which protocol is connectionless?",
    options: ["TCP", "FTP", "UDP", "SSH"],
    answer: 2,
    explanation: "UDP sends datagrams without establishing a connection."
  },
  {
    id: "CN-E14",
    question: "What does IP stand for?",
    options: ["Internet Protocol", "Internal Process", "Information Port", "Integrated Program"],
    answer: 0,
    explanation: "IP stands for Internet Protocol."
  },
  {
    id: "CN-E15",
    question: "Which IP version uses 32-bit addresses?",
    options: ["IPv4", "IPv6", "IPX", "TCP"],
    answer: 0,
    explanation: "IPv4 uses 32-bit addresses, commonly written in dotted-decimal notation."
  },
  {
    id: "CN-E16",
    question: "How many bits are present in an IPv6 address?",
    options: ["32", "64", "128", "256"],
    answer: 2,
    explanation: "IPv6 addresses are 128 bits long."
  },
  {
    id: "CN-E17",
    question: "Which address uniquely identifies a network interface at the Data Link layer?",
    options: ["IP address", "MAC address", "Port number", "URL"],
    answer: 1,
    explanation: "A MAC address identifies a network interface at the Data Link layer."
  },
  {
    id: "CN-E18",
    question: "What is the default port number of HTTP?",
    options: ["21", "25", "80", "443"],
    answer: 2,
    explanation: "HTTP commonly uses TCP port 80 by default."
  },
  {
    id: "CN-E19",
    question: "What is the default port number of HTTPS?",
    options: ["53", "110", "443", "8080"],
    answer: 2,
    explanation: "HTTPS commonly uses TCP port 443 by default."
  },
  {
    id: "CN-E20",
    question: "Which protocol is used to transfer files between computers?",
    options: ["FTP", "SMTP", "DNS", "DHCP"],
    answer: 0,
    explanation: "FTP is a protocol designed for transferring files over a network."
  },
  {
    id: "CN-E21",
    question: "Which protocol is mainly used to send emails?",
    options: ["POP3", "SMTP", "HTTP", "ARP"],
    answer: 1,
    explanation: "SMTP is used for sending and relaying email messages."
  },
  {
    id: "CN-E22",
    question: "Which protocol is commonly used to retrieve emails from a mail server?",
    options: ["SMTP", "POP3", "FTP", "SNMP"],
    answer: 1,
    explanation: "POP3 is used by email clients to retrieve messages from a mail server."
  },
  {
    id: "CN-E23",
    question: "What is the main function of DNS?",
    options: ["Translate domain names into IP addresses", "Encrypt files", "Assign MAC addresses", "Transfer emails"],
    answer: 0,
    explanation: "DNS resolves domain names into IP addresses and other DNS records."
  },
  {
    id: "CN-E24",
    question: "Which protocol automatically assigns IP configuration to devices?",
    options: ["DNS", "DHCP", "FTP", "HTTP"],
    answer: 1,
    explanation: "DHCP automatically provides IP addresses and other network configuration."
  },
  {
    id: "CN-E25",
    question: "What does URL stand for?",
    options: ["Uniform Resource Locator", "Universal Routing Link", "User Reference Location", "Unified Resource Logic"],
    answer: 0,
    explanation: "URL stands for Uniform Resource Locator."
  },
  {
    id: "CN-E26",
    question: "Which command is commonly used to test network connectivity?",
    options: ["ping", "mkdir", "copy", "format"],
    answer: 0,
    explanation: "The ping utility tests reachability using ICMP echo requests and replies where supported."
  },
  {
    id: "CN-E27",
    question: "Which protocol is commonly used by ping?",
    options: ["FTP", "ICMP", "SMTP", "POP3"],
    answer: 1,
    explanation: "Ping commonly uses ICMP Echo Request and Echo Reply messages."
  },
  {
    id: "CN-E28",
    question: "What does a repeater do in a network?",
    options: ["Regenerates or retransmits signals", "Assigns IP addresses", "Stores web pages", "Filters application data"],
    answer: 0,
    explanation: "A repeater regenerates signals to extend the transmission distance."
  },
  {
    id: "CN-E29",
    question: "Which topology connects all devices to a central device?",
    options: ["Bus", "Ring", "Star", "Mesh"],
    answer: 2,
    explanation: "In star topology, devices connect through a central hub or switch."
  },
  {
    id: "CN-E30",
    question: "Which topology connects devices in a closed loop?",
    options: ["Star", "Ring", "Bus", "Tree"],
    answer: 1,
    explanation: "Ring topology connects each device to neighboring devices in a closed loop."
  },
  {
    id: "CN-E31",
    question: "Which transmission medium uses light to carry data?",
    options: ["Coaxial cable", "Twisted pair cable", "Optical fiber", "Telephone wire"],
    answer: 2,
    explanation: "Optical fiber transmits data using light signals."
  },
  {
    id: "CN-E32",
    question: "Which cable is commonly used in Ethernet LAN installations?",
    options: ["Twisted pair cable", "Power cable", "HDMI cable", "USB cable"],
    answer: 0,
    explanation: "Twisted pair Ethernet cables such as Cat5e and Cat6 are widely used in LANs."
  },
  {
    id: "CN-E33",
    question: "What is bandwidth in networking?",
    options: ["The capacity of a communication channel to carry data", "The physical length of a cable", "The number of connected computers", "The size of an IP address"],
    answer: 0,
    explanation: "Bandwidth describes the capacity of a communication channel, commonly measured in bits per second."
  },
  {
    id: "CN-E34",
    question: "What does latency measure?",
    options: ["Delay in data transmission", "Total storage capacity", "Number of network users", "Cable thickness"],
    answer: 0,
    explanation: "Latency is the time taken for data to travel between endpoints or for a response to return."
  },
  {
    id: "CN-E35",
    question: "Which communication mode allows transmission in both directions, but not simultaneously?",
    options: ["Simplex", "Half-duplex", "Full-duplex", "Multiplex"],
    answer: 1,
    explanation: "Half-duplex communication supports both directions, but only one direction at a time."
  },
  {
    id: "CN-E36",
    question: "Which communication mode allows simultaneous two-way transmission?",
    options: ["Simplex", "Half-duplex", "Full-duplex", "Broadcast"],
    answer: 2,
    explanation: "Full-duplex communication allows both devices to transmit and receive simultaneously."
  },
  {
    id: "CN-E37",
    question: "What is packet switching?",
    options: ["Dividing data into packets for transmission", "Sending data only through one dedicated circuit", "Converting data into printed documents", "Blocking all network traffic"],
    answer: 0,
    explanation: "Packet switching divides data into packets that can travel through a shared network."
  },
  {
    id: "CN-E38",
    question: "Which device broadcasts incoming data to all ports without learning destination MAC addresses?",
    options: ["Router", "Hub", "Layer 3 switch", "Firewall"],
    answer: 1,
    explanation: "A traditional hub repeats incoming signals to all other ports."
  },
  {
    id: "CN-E39",
    question: "Which protocol maps an IPv4 address to a MAC address on a local network?",
    options: ["ARP", "DNS", "SMTP", "HTTP"],
    answer: 0,
    explanation: "ARP resolves an IPv4 address to a link-layer address on a local network."
  },
  {
    id: "CN-E40",
    question: "What is the purpose of a subnet mask?",
    options: ["Identify the network and host portions of an IPv4 address", "Encrypt an IP address", "Assign a domain name", "Detect computer viruses"],
    answer: 0,
    explanation: "A subnet mask identifies which IPv4 address bits represent the network and host portions."
  },
  {
    id: "CN-E41",
    question: "Which address is the IPv4 loopback address commonly used for testing a local TCP/IP stack?",
    options: ["192.168.1.1", "127.0.0.1", "8.8.8.8", "255.255.255.255"],
    answer: 1,
    explanation: "127.0.0.1 is the commonly used IPv4 loopback address."
  },
  {
    id: "CN-E42",
    question: "Which of these is a private IPv4 address?",
    options: ["8.8.8.8", "172.20.5.4", "1.1.1.1", "203.0.113.10"],
    answer: 1,
    explanation: "172.20.5.4 belongs to the private 172.16.0.0/12 address range."
  },
  {
    id: "CN-E43",
    question: "Which protocol provides secure remote command-line access?",
    options: ["Telnet", "SSH", "FTP", "HTTP"],
    answer: 1,
    explanation: "SSH provides encrypted remote login and command execution."
  },
  {
    id: "CN-E44",
    question: "Which protocol sends data without providing built-in delivery acknowledgements?",
    options: ["TCP", "UDP", "HTTPS", "SSH"],
    answer: 1,
    explanation: "UDP does not provide TCP-style acknowledgements, retransmission, or ordered delivery."
  },
  {
    id: "CN-E45",
    question: "What is the primary function of a firewall?",
    options: ["Monitor and control network traffic based on security rules", "Increase screen resolution", "Create user documents", "Replace the operating system"],
    answer: 0,
    explanation: "A firewall filters network traffic according to configured security policies."
  },
  {
    id: "CN-E46",
    question: "Which network type typically connects personal devices over a very short range?",
    options: ["WAN", "MAN", "PAN", "SAN"],
    answer: 2,
    explanation: "A Personal Area Network connects devices around an individual, often using Bluetooth."
  },
  {
    id: "CN-E47",
    question: "What does Wi-Fi primarily provide?",
    options: ["Wireless local area network connectivity", "Wired optical transmission", "Satellite television", "Database management"],
    answer: 0,
    explanation: "Wi-Fi provides wireless networking based on IEEE 802.11 standards."
  },
  {
    id: "CN-E48",
    question: "Which IEEE standard family is associated with Ethernet?",
    options: ["802.11", "802.3", "802.15", "802.16"],
    answer: 1,
    explanation: "IEEE 802.3 defines Ethernet standards."
  },
  {
    id: "CN-E49",
    question: "Which IEEE standard family is associated with Wi-Fi?",
    options: ["802.3", "802.5", "802.11", "802.1Q"],
    answer: 2,
    explanation: "IEEE 802.11 defines wireless LAN standards commonly known as Wi-Fi."
  },
  {
    id: "CN-E50",
    question: "What is the main purpose of a modem?",
    options: ["Modulate and demodulate signals for communication", "Store database records", "Assign MAC addresses", "Display network diagrams"],
    answer: 0,
    explanation: "A modem converts signals between forms suitable for transmission over a communication medium."
  }
];


const medium = [
  {
    id: "CN-M01",
    question: "Which OSI layer is responsible for logical addressing and routing?",
    options: ["Physical", "Data Link", "Network", "Session"],
    answer: 2,
    explanation: "The Network layer handles logical addressing and routing packets between networks."
  },
  {
    id: "CN-M02",
    question: "What is the Protocol Data Unit (PDU) of the Transport layer commonly called?",
    options: ["Frame", "Packet", "Segment", "Bit"],
    answer: 2,
    explanation: "The Transport layer PDU is commonly called a segment for TCP and a datagram for UDP."
  },
  {
    id: "CN-M03",
    question: "Which OSI layer uses MAC addresses for local delivery?",
    options: ["Network", "Data Link", "Transport", "Application"],
    answer: 1,
    explanation: "The Data Link layer uses MAC addresses to deliver frames across a local link."
  },
  {
    id: "CN-M04",
    question: "Which TCP mechanism controls the rate at which data is sent based on receiver capacity?",
    options: ["Flow control", "Routing", "Fragmentation", "Encryption"],
    answer: 0,
    explanation: "TCP flow control uses the receiver's advertised window to prevent overwhelming its buffer."
  },
  {
    id: "CN-M05",
    question: "What is the purpose of TCP's three-way handshake?",
    options: ["Establish a TCP connection", "Terminate a connection", "Assign an IP address", "Resolve a domain name"],
    answer: 0,
    explanation: "SYN, SYN-ACK, and ACK establish and synchronize a TCP connection."
  },
  {
    id: "CN-M06",
    question: "Which TCP flag is used to initiate a connection?",
    options: ["FIN", "RST", "SYN", "PSH"],
    answer: 2,
    explanation: "The SYN flag is used to initiate a TCP connection and synchronize sequence numbers."
  },
  {
    id: "CN-M07",
    question: "Which TCP flag is commonly used to initiate an orderly connection termination?",
    options: ["SYN", "FIN", "URG", "ECE"],
    answer: 1,
    explanation: "FIN indicates that a sender has finished sending data and wishes to close its side of the connection."
  },
  {
    id: "CN-M08",
    question: "What is the main purpose of TCP acknowledgements?",
    options: ["Confirm received data", "Assign MAC addresses", "Encrypt packets", "Select DNS servers"],
    answer: 0,
    explanation: "Acknowledgements inform the sender about successfully received data."
  },
  {
    id: "CN-M09",
    question: "Which TCP feature helps recover lost segments?",
    options: ["Retransmission", "Broadcasting", "NAT", "Address resolution"],
    answer: 0,
    explanation: "TCP retransmits data when loss is detected through mechanisms such as timeouts or duplicate acknowledgements."
  },
  {
    id: "CN-M10",
    question: "Which protocol is commonly used for real-time applications where low delay is preferred over guaranteed delivery?",
    options: ["TCP", "UDP", "FTP", "SMTP"],
    answer: 1,
    explanation: "UDP has low protocol overhead and is often used for latency-sensitive traffic."
  },
  {
    id: "CN-M11",
    question: "What is the main function of NAT?",
    options: ["Translate IP addresses between address spaces", "Encrypt DNS records", "Detect cable faults", "Assign MAC addresses"],
    answer: 0,
    explanation: "Network Address Translation modifies IP address information as packets pass through a router or gateway."
  },
  {
    id: "CN-M12",
    question: "Which technique allows multiple private hosts to share one public IPv4 address using port numbers?",
    options: ["PAT", "ARP", "ICMP", "VLAN"],
    answer: 0,
    explanation: "Port Address Translation distinguishes connections using transport-layer port numbers."
  },
  {
    id: "CN-M13",
    question: "What is the network address of 192.168.10.25/24?",
    options: ["192.168.10.0", "192.168.10.25", "192.168.10.255", "192.168.0.0"],
    answer: 0,
    explanation: "A /24 prefix uses 255.255.255.0, making 192.168.10.0 the network address."
  },
  {
    id: "CN-M14",
    question: "How many usable host addresses are available in a traditional IPv4 /26 subnet?",
    options: ["30", "62", "64", "126"],
    answer: 1,
    explanation: "A /26 subnet has 64 total addresses; traditionally, 2 are reserved for network and broadcast, leaving 62 usable hosts."
  },
  {
    id: "CN-M15",
    question: "What is the dotted-decimal subnet mask for /27?",
    options: ["255.255.255.0", "255.255.255.128", "255.255.255.224", "255.255.255.192"],
    answer: 2,
    explanation: "A /27 mask contains 27 network bits and is represented as 255.255.255.224."
  },
  {
    id: "CN-M16",
    question: "Which IPv4 address is the limited broadcast address?",
    options: ["0.0.0.0", "127.0.0.1", "255.255.255.255", "224.0.0.1"],
    answer: 2,
    explanation: "255.255.255.255 is the limited broadcast address for the local network."
  },
  {
    id: "CN-M17",
    question: "Which IPv4 address range is reserved for loopback testing?",
    options: ["10.0.0.0/8", "127.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"],
    answer: 1,
    explanation: "The entire 127.0.0.0/8 range is reserved for IPv4 loopback."
  },
  {
    id: "CN-M18",
    question: "Which IPv4 address range is reserved for multicast?",
    options: ["Class A", "Class B", "Class C", "Class D"],
    answer: 3,
    explanation: "Class D addresses, 224.0.0.0 through 239.255.255.255, are used for multicast."
  },
  {
    id: "CN-M19",
    question: "Which protocol reports network errors and diagnostic information?",
    options: ["ICMP", "FTP", "SMTP", "DHCP"],
    answer: 0,
    explanation: "ICMP carries error-reporting and diagnostic messages for IP networking."
  },
  {
    id: "CN-M20",
    question: "Which command-line utility displays the path packets take toward a destination?",
    options: ["traceroute or tracert", "mkdir", "ipconfig only", "hostname"],
    answer: 0,
    explanation: "Traceroute and Windows tracert help identify intermediate routing hops."
  },
  {
    id: "CN-M21",
    question: "Which routing protocol uses hop count as its primary metric?",
    options: ["OSPF", "RIP", "BGP", "IS-IS"],
    answer: 1,
    explanation: "RIP uses hop count and has a maximum usable metric of 15 hops."
  },
  {
    id: "CN-M22",
    question: "Which routing protocol is classified as a link-state protocol?",
    options: ["RIP", "OSPF", "BGP", "EIGRP"],
    answer: 1,
    explanation: "OSPF is a link-state interior gateway routing protocol."
  },
  {
    id: "CN-M23",
    question: "Which algorithm is used by OSPF to calculate shortest paths?",
    options: ["Bellman-Ford", "Dijkstra", "RSA", "Round Robin"],
    answer: 1,
    explanation: "OSPF uses Dijkstra's Shortest Path First algorithm."
  },
  {
    id: "CN-M24",
    question: "Which algorithm is traditionally associated with distance-vector routing?",
    options: ["Dijkstra", "Bellman-Ford", "AES", "Prim's"],
    answer: 1,
    explanation: "Distance-vector routing is based on Bellman-Ford-style calculations."
  },
  {
    id: "CN-M25",
    question: "Which routing protocol is primarily used to exchange routing information between autonomous systems on the Internet?",
    options: ["RIP", "OSPF", "BGP", "ARP"],
    answer: 2,
    explanation: "BGP is the inter-domain routing protocol used to exchange routes between autonomous systems."
  },
  {
    id: "CN-M26",
    question: "What is the purpose of a routing table?",
    options: ["Store information used to forward packets toward destinations", "Store email messages", "Assign MAC addresses to users", "Encrypt network traffic"],
    answer: 0,
    explanation: "A routing table contains destination prefixes and next-hop or interface information."
  },
  {
    id: "CN-M27",
    question: "What does the default gateway do?",
    options: ["Forwards traffic to destinations outside the local network", "Stores DNS records", "Assigns passwords", "Compresses packets"],
    answer: 0,
    explanation: "A default gateway is the next-hop router used when no more specific route matches."
  },
  {
    id: "CN-M28",
    question: "Which switching method begins forwarding a frame after reading its destination address?",
    options: ["Store-and-forward", "Cut-through", "Circuit switching", "Packet fragmentation"],
    answer: 1,
    explanation: "Cut-through switching starts forwarding after reading enough of the frame to identify its destination."
  },
  {
    id: "CN-M29",
    question: "What is the main purpose of a VLAN?",
    options: ["Logically divide a switched network into separate broadcast domains", "Increase cable length", "Replace IP addressing", "Encrypt all packets"],
    answer: 0,
    explanation: "VLANs logically segment a Layer 2 network into separate broadcast domains."
  },
  {
    id: "CN-M30",
    question: "Which IEEE standard defines VLAN tagging for Ethernet?",
    options: ["802.3", "802.11", "802.1Q", "802.15"],
    answer: 2,
    explanation: "IEEE 802.1Q defines VLAN tagging on Ethernet frames."
  },
  {
    id: "CN-M31",
    question: "What is the purpose of Spanning Tree Protocol?",
    options: ["Prevent Layer 2 switching loops", "Assign IP addresses", "Encrypt wireless traffic", "Resolve domain names"],
    answer: 0,
    explanation: "STP prevents switching loops by logically blocking redundant paths."
  },
  {
    id: "CN-M32",
    question: "Which device primarily operates at the OSI Data Link layer?",
    options: ["Traditional Ethernet switch", "Router", "Application gateway", "DNS server"],
    answer: 0,
    explanation: "A traditional Layer 2 Ethernet switch forwards frames using MAC addresses."
  },
  {
    id: "CN-M33",
    question: "Which protocol resolves an IPv4 address to a MAC address?",
    options: ["ARP", "DNS", "DHCP", "SMTP"],
    answer: 0,
    explanation: "ARP discovers the link-layer address associated with an IPv4 address on a local link."
  },
  {
    id: "CN-M34",
    question: "What is the purpose of a DHCP lease?",
    options: ["Specify the period for which a client may use an assigned IP configuration", "Encrypt a network connection", "Set the MAC address permanently", "Determine the routing metric"],
    answer: 0,
    explanation: "A DHCP lease defines how long a client may use its assigned address before renewal is required."
  },
  {
    id: "CN-M35",
    question: "Which DHCP message is sent by a client to locate available DHCP servers?",
    options: ["DHCPDISCOVER", "DHCPOFFER", "DHCPACK", "DHCPRELEASE"],
    answer: 0,
    explanation: "DHCPDISCOVER is the initial broadcast message used to locate DHCP servers."
  },
  {
    id: "CN-M36",
    question: "Which DNS record maps a hostname to an IPv4 address?",
    options: ["AAAA", "A", "MX", "PTR"],
    answer: 1,
    explanation: "An A record maps a DNS name to an IPv4 address."
  },
  {
    id: "CN-M37",
    question: "Which DNS record identifies mail servers for a domain?",
    options: ["CNAME", "MX", "NS", "TXT"],
    answer: 1,
    explanation: "MX records specify mail servers responsible for receiving email for a domain."
  },
  {
    id: "CN-M38",
    question: "What is the purpose of a CNAME record?",
    options: ["Create an alias from one DNS name to another", "Map a hostname directly to an IPv4 address", "Specify an email server", "Store a network route"],
    answer: 0,
    explanation: "A CNAME record aliases one DNS name to another canonical name."
  },
  {
    id: "CN-M39",
    question: "Which port is commonly used by DNS queries?",
    options: ["25", "53", "110", "443"],
    answer: 1,
    explanation: "DNS commonly uses port 53 over UDP and TCP."
  },
  {
    id: "CN-M40",
    question: "Which port is the default for SSH?",
    options: ["21", "22", "23", "25"],
    answer: 1,
    explanation: "SSH commonly uses TCP port 22."
  },
  {
    id: "CN-M41",
    question: "Which port is commonly used by SMTP for server-to-server email transfer?",
    options: ["25", "53", "80", "143"],
    answer: 0,
    explanation: "SMTP commonly uses TCP port 25 for message transfer between mail servers."
  },
  {
    id: "CN-M42",
    question: "Which port is commonly associated with Telnet?",
    options: ["20", "22", "23", "443"],
    answer: 2,
    explanation: "Telnet commonly uses TCP port 23 and does not provide encryption by default."
  },
  {
    id: "CN-M43",
    question: "What is the main purpose of TLS?",
    options: ["Provide encryption and authentication for communication", "Assign network addresses", "Manage Ethernet switching", "Resolve IP addresses"],
    answer: 0,
    explanation: "TLS protects communication through encryption, integrity checks, and authentication."
  },
  {
    id: "CN-M44",
    question: "Which wireless security protocol is generally stronger than WEP?",
    options: ["WEP", "WPA2", "Open authentication", "No encryption"],
    answer: 1,
    explanation: "WPA2 provides stronger wireless security than the obsolete and insecure WEP protocol."
  },
  {
    id: "CN-M45",
    question: "What is the main purpose of a VPN?",
    options: ["Create a protected connection over an untrusted network", "Increase monitor resolution", "Replace all routing protocols", "Remove IP addresses"],
    answer: 0,
    explanation: "A VPN creates a protected logical connection, commonly using encryption and tunneling."
  },
  {
    id: "CN-M46",
    question: "Which attack attempts to overwhelm a service with traffic from multiple sources?",
    options: ["Phishing", "DDoS", "SQL injection", "Password spraying"],
    answer: 1,
    explanation: "A Distributed Denial-of-Service attack uses multiple sources to exhaust a target's resources."
  },
  {
    id: "CN-M47",
    question: "What is packet loss?",
    options: ["Packets failing to reach their intended destination", "Packets being encrypted", "Packets receiving new MAC addresses", "Packets being compressed"],
    answer: 0,
    explanation: "Packet loss occurs when transmitted packets fail to arrive at their destination."
  },
  {
    id: "CN-M48",
    question: "What does jitter represent in networking?",
    options: ["Variation in packet delay", "Total network bandwidth", "Number of connected routers", "IP address length"],
    answer: 0,
    explanation: "Jitter measures variation in packet arrival delay and can affect real-time applications."
  },
  {
    id: "CN-M49",
    question: "Which technology allows multiple physical links to be combined into one logical link?",
    options: ["Link aggregation", "ARP spoofing", "Subnetting", "DNS forwarding"],
    answer: 0,
    explanation: "Link aggregation combines physical links to increase capacity and potentially improve redundancy."
  },
  {
    id: "CN-M50",
    question: "What is Quality of Service (QoS) used for?",
    options: ["Prioritize and manage network traffic according to requirements", "Assign domain names", "Replace routing tables", "Create database backups"],
    answer: 0,
    explanation: "QoS mechanisms prioritize traffic and manage bandwidth, delay, jitter, and packet loss."
  }
];



const difficult = [
  {
    id: "CN-D01",
    question: "A router receives a packet with destination 10.20.30.40. Which route is selected if the table contains 10.0.0.0/8, 10.20.0.0/16 and 10.20.30.0/24?",
    options: ["10.0.0.0/8", "10.20.0.0/16", "10.20.30.0/24", "Default route"],
    answer: 2,
    explanation: "Longest prefix matching selects the most specific matching route, which is 10.20.30.0/24."
  },
  {
    id: "CN-D02",
    question: "A network uses the subnet 192.168.5.64/27. What is its broadcast address?",
    options: ["192.168.5.95", "192.168.5.96", "192.168.5.94", "192.168.5.127"],
    answer: 0,
    explanation: "A /27 subnet contains 32 addresses. The range is .64 to .95, making .95 the broadcast address."
  },
  {
    id: "CN-D03",
    question: "What is the network address of 172.16.35.123/20?",
    options: ["172.16.32.0", "172.16.0.0", "172.16.35.0", "172.16.48.0"],
    answer: 0,
    explanation: "A /20 mask has a block size of 16 in the third octet. The value 35 falls in the 32–47 block."
  },
  {
    id: "CN-D04",
    question: "How many usable host addresses are available in an IPv4 /28 subnet under traditional subnetting rules?",
    options: ["12", "14", "16", "30"],
    answer: 1,
    explanation: "A /28 leaves 4 host bits, giving 16 total addresses. Subtracting network and broadcast addresses leaves 14."
  },
  {
    id: "CN-D05",
    question: "Which prefix represents the largest subnet among these options?",
    options: ["/24", "/26", "/28", "/30"],
    answer: 0,
    explanation: "A smaller prefix length leaves more host bits, so /24 provides the largest address block here."
  },
  {
    id: "CN-D06",
    question: "A host has IP address 192.168.1.70/26. Which address is its network address?",
    options: ["192.168.1.0", "192.168.1.64", "192.168.1.70", "192.168.1.128"],
    answer: 1,
    explanation: "A /26 subnet has blocks of 64 addresses. Address .70 belongs to the .64–.127 block."
  },
  {
    id: "CN-D07",
    question: "Which IPv6 address type is used for communication with the nearest member of a group?",
    options: ["Unicast", "Anycast", "Multicast", "Broadcast"],
    answer: 1,
    explanation: "Anycast delivers a packet to one member of a group, typically the nearest according to routing."
  },
  {
    id: "CN-D08",
    question: "Which IPv6 address prefix is reserved for link-local addresses?",
    options: ["FE80::/10", "FC00::/7", "2000::/3", "FF00::/8"],
    answer: 0,
    explanation: "IPv6 link-local unicast addresses use the FE80::/10 prefix."
  },
  {
    id: "CN-D09",
    question: "Which IPv6 mechanism performs the role of address resolution on a local link?",
    options: ["ARP", "Neighbor Discovery Protocol", "RARP", "BOOTP"],
    answer: 1,
    explanation: "IPv6 Neighbor Discovery uses ICMPv6 messages to discover link-layer addresses and neighboring routers."
  },
  {
    id: "CN-D10",
    question: "What is the purpose of IPv6 SLAAC?",
    options: ["Automatically configure IPv6 addresses", "Translate IPv6 into MAC addresses", "Encrypt routing updates", "Assign TCP port numbers"],
    answer: 0,
    explanation: "Stateless Address Autoconfiguration allows an IPv6 host to configure its address using router advertisements."
  },
  {
    id: "CN-D11",
    question: "What problem does split horizon help prevent in distance-vector routing?",
    options: ["Routing loops", "IP fragmentation", "DNS poisoning", "MAC address duplication"],
    answer: 0,
    explanation: "Split horizon prevents a router from advertising a route back through the interface from which it was learned."
  },
  {
    id: "CN-D12",
    question: "What is the purpose of route poisoning in distance-vector routing?",
    options: ["Advertise an unreachable route with an infinite metric", "Encrypt routing updates", "Increase available bandwidth", "Assign a new subnet mask"],
    answer: 0,
    explanation: "Route poisoning advertises a failed route with an infinite metric to indicate that it is unreachable."
  },
  {
    id: "CN-D13",
    question: "Which OSPF router is responsible for reducing adjacency complexity on a broadcast network?",
    options: ["Designated Router", "Border Gateway", "Root Bridge", "Default Gateway"],
    answer: 0,
    explanation: "The Designated Router and Backup Designated Router reduce the number of OSPF adjacencies on broadcast networks."
  },
  {
    id: "CN-D14",
    question: "Which OSPF area is considered the backbone area?",
    options: ["Area 0", "Area 1", "Area 10", "Area 255"],
    answer: 0,
    explanation: "OSPF Area 0 is the backbone area through which inter-area routing information is exchanged."
  },
  {
    id: "CN-D15",
    question: "Which BGP attribute is primarily used to prevent routing loops between autonomous systems?",
    options: ["AS_PATH", "MED", "NEXT_HOP", "LOCAL_PREF"],
    answer: 0,
    explanation: "AS_PATH lists the autonomous systems traversed by a route. A router rejects routes containing its own AS number."
  },
  {
    id: "CN-D16",
    question: "What is the main difference between eBGP and iBGP?",
    options: ["eBGP exchanges routes between autonomous systems; iBGP exchanges routes within one autonomous system", "eBGP uses UDP while iBGP uses TCP", "iBGP is used only for IPv6", "There is no difference"],
    answer: 0,
    explanation: "External BGP operates between autonomous systems, while Internal BGP distributes BGP routes within the same AS."
  },
  {
    id: "CN-D17",
    question: "Which TCP mechanism adjusts the sender's transmission rate according to network congestion?",
    options: ["Congestion control", "DNS caching", "Address translation", "Frame switching"],
    answer: 0,
    explanation: "TCP congestion control adjusts the congestion window to reduce the risk of overwhelming the network."
  },
  {
    id: "CN-D18",
    question: "What is the purpose of TCP's slow-start algorithm?",
    options: ["Gradually increase the congestion window at the beginning of transmission", "Immediately send the maximum possible data", "Disable acknowledgements", "Reduce the receiver's buffer size"],
    answer: 0,
    explanation: "Slow start begins with a small congestion window and increases it as acknowledgements arrive."
  },
  {
    id: "CN-D19",
    question: "What does TCP's receive window primarily advertise?",
    options: ["Available receiver buffer capacity", "The sender's public IP address", "The network's MTU", "The number of routers in a path"],
    answer: 0,
    explanation: "The advertised receive window tells the sender how much additional data the receiver can accept."
  },
  {
    id: "CN-D20",
    question: "What is the purpose of the TCP TIME_WAIT state?",
    options: ["Allow delayed segments to expire and ensure the final acknowledgement can be retransmitted", "Discover DNS servers", "Allocate a new IP address", "Start congestion avoidance"],
    answer: 0,
    explanation: "TIME_WAIT helps ensure reliable connection termination and prevents old duplicate segments from interfering with later connections."
  },
  {
    id: "CN-D21",
    question: "Which TCP feature allows a receiver to acknowledge a range of data blocks rather than only the next expected byte?",
    options: ["Selective Acknowledgment", "Three-way handshake", "Window scaling", "Fast open"],
    answer: 0,
    explanation: "TCP SACK allows receivers to report non-contiguous blocks of successfully received data."
  },
  {
    id: "CN-D22",
    question: "What is the primary purpose of the TCP Maximum Segment Size (MSS)?",
    options: ["Specify the maximum TCP payload size in a segment", "Specify the maximum IP address length", "Define the Ethernet frame's MAC address size", "Set the DNS response limit"],
    answer: 0,
    explanation: "MSS specifies the maximum amount of application data carried in a TCP segment, excluding TCP and IP headers."
  },
  {
    id: "CN-D23",
    question: "What does Path MTU Discovery attempt to determine?",
    options: ["The smallest MTU along a path to a destination", "The fastest DNS server", "The number of active TCP ports", "The destination's MAC address"],
    answer: 0,
    explanation: "Path MTU Discovery determines the smallest supported packet size along a network path to avoid fragmentation."
  },
  {
    id: "CN-D24",
    question: "What happens when an IPv4 router needs to forward a packet larger than the outgoing interface MTU and the Don't Fragment bit is set?",
    options: ["The router drops the packet and normally sends an ICMP error", "The router always fragments it", "The router changes the destination IP", "The router converts it into UDP"],
    answer: 0,
    explanation: "With DF set, the router cannot fragment the packet and normally reports the problem using ICMP."
  },
  {
    id: "CN-D25",
    question: "Which Ethernet mechanism detects frame transmission errors?",
    options: ["Frame Check Sequence using CRC", "TCP checksum only", "DNSSEC", "IP address masking"],
    answer: 0,
    explanation: "Ethernet uses a Frame Check Sequence based on CRC to detect corruption in received frames."
  },
  {
    id: "CN-D26",
    question: "What is the purpose of a switch's MAC address table?",
    options: ["Associate MAC addresses with switch ports", "Map domain names to IP addresses", "Store TCP session keys", "Assign VLAN IP addresses automatically"],
    answer: 0,
    explanation: "A switch learns source MAC addresses and associates them with the ports where frames arrive."
  },
  {
    id: "CN-D27",
    question: "What does a Layer 2 switch typically do when it receives a frame with an unknown unicast destination MAC address?",
    options: ["Flood it out other ports in the same VLAN, excluding the incoming port", "Drop every frame immediately", "Send it to the DNS server", "Convert it into a broadcast IP packet"],
    answer: 0,
    explanation: "Unknown unicast frames are flooded within the VLAN so the destination can receive them."
  },
  {
    id: "CN-D28",
    question: "What is the main purpose of BPDU Guard on a switch port?",
    options: ["Protect edge ports by disabling them if a BPDU is received", "Increase the Ethernet MTU", "Encrypt spanning-tree messages", "Assign a root bridge automatically"],
    answer: 0,
    explanation: "BPDU Guard helps protect edge ports by placing a port into an error-disabled state when it receives a BPDU."
  },
  {
    id: "CN-D29",
    question: "Which Spanning Tree Protocol concept identifies the switch with the lowest bridge ID?",
    options: ["Root Bridge election", "Designated Router election", "Default Route selection", "Gateway Redundancy"],
    answer: 0,
    explanation: "STP elects the switch with the lowest bridge ID as the Root Bridge."
  },
  {
    id: "CN-D30",
    question: "What is the main purpose of Link Aggregation Control Protocol (LACP)?",
    options: ["Negotiate and manage bundled physical links", "Assign IP addresses dynamically", "Resolve MAC addresses", "Encrypt Ethernet frames"],
    answer: 0,
    explanation: "LACP negotiates and manages link aggregation groups between compatible network devices."
  },
  {
    id: "CN-D31",
    question: "Which attack involves sending forged ARP messages to associate an attacker's MAC address with another host's IP address?",
    options: ["ARP spoofing", "DNS tunneling", "SYN scanning", "Smurf attack"],
    answer: 0,
    explanation: "ARP spoofing uses forged ARP messages to manipulate IP-to-MAC address mappings on a local network."
  },
  {
    id: "CN-D32",
    question: "What is the main goal of DNS cache poisoning?",
    options: ["Cause users to receive fraudulent DNS responses", "Increase DNS server storage", "Encrypt DNS queries", "Prevent all domain lookups"],
    answer: 0,
    explanation: "DNS cache poisoning inserts false DNS information into a resolver's cache, potentially redirecting users."
  },
  {
    id: "CN-D33",
    question: "Which DNS security extension provides authentication and integrity for DNS data?",
    options: ["DNSSEC", "DHCP", "NAT", "SNMP"],
    answer: 0,
    explanation: "DNSSEC uses digital signatures to authenticate DNS data and protect its integrity."
  },
  {
    id: "CN-D34",
    question: "Which protocol provides secure remote terminal access and supports encrypted communication?",
    options: ["Telnet", "SSH", "TFTP", "HTTP"],
    answer: 1,
    explanation: "SSH provides encrypted remote login and secure command execution."
  },
  {
    id: "CN-D35",
    question: "Which security principle is supported by using separate VLANs for different departments?",
    options: ["Network segmentation", "Data compression", "Dynamic routing", "Packet fragmentation"],
    answer: 0,
    explanation: "Network segmentation separates systems into smaller logical zones and can limit unnecessary access."
  },
  {
    id: "CN-D36",
    question: "What is the primary function of an intrusion detection system (IDS)?",
    options: ["Monitor activity and identify suspicious events", "Automatically replace all routers", "Assign private IP addresses", "Increase physical cable bandwidth"],
    answer: 0,
    explanation: "An IDS monitors network or host activity and generates alerts about suspicious behavior."
  },
  {
    id: "CN-D37",
    question: "How does an intrusion prevention system (IPS) differ from a passive IDS?",
    options: ["An IPS can actively block detected malicious traffic", "An IPS only assigns IP addresses", "An IPS cannot inspect packets", "An IPS is exclusively a DNS service"],
    answer: 0,
    explanation: "An inline IPS can take preventive action, such as dropping malicious packets."
  },
  {
    id: "CN-D38",
    question: "Which firewall approach tracks the state of active network connections?",
    options: ["Stateless packet filtering", "Stateful inspection", "Simple MAC learning", "DNS forwarding"],
    answer: 1,
    explanation: "Stateful firewalls maintain connection state and use it when evaluating traffic."
  },
  {
    id: "CN-D39",
    question: "What is the purpose of IPsec's Authentication Header (AH)?",
    options: ["Provide data integrity and origin authentication without encryption", "Encrypt all application data", "Assign IPv6 addresses", "Translate private IP addresses"],
    answer: 0,
    explanation: "AH provides integrity and data-origin authentication, but does not provide confidentiality through encryption."
  },
  {
    id: "CN-D40",
    question: "Which IPsec protocol provides confidentiality through encryption and can also provide integrity and authentication?",
    options: ["ESP", "ARP", "ICMP", "RARP"],
    answer: 0,
    explanation: "Encapsulating Security Payload provides encryption and can also provide integrity and authentication."
  },
  {
    id: "CN-D41",
    question: "Which wireless feature allows a client to move between access points while maintaining network connectivity?",
    options: ["Roaming", "Fragmentation", "Port forwarding", "Address translation"],
    answer: 0,
    explanation: "Wireless roaming allows a client to transition between access points within a network."
  },
  {
    id: "CN-D42",
    question: "What is the main purpose of the IEEE 802.11 roaming assistance standards 802.11k and 802.11v?",
    options: ["Help clients discover and select suitable access points", "Replace Wi-Fi encryption", "Assign IPv4 subnet masks", "Provide Ethernet frame checksums"],
    answer: 0,
    explanation: "802.11k provides radio resource information, while 802.11v supports network-assisted client management."
  },
  {
    id: "CN-D43",
    question: "Which Wi-Fi security standard uses Simultaneous Authentication of Equals (SAE)?",
    options: ["WEP", "WPA", "WPA2-Personal", "WPA3-Personal"],
    answer: 3,
    explanation: "WPA3-Personal uses SAE for password-based authentication."
  },
  {
    id: "CN-D44",
    question: "What is the main purpose of a wireless controller in a centrally managed WLAN?",
    options: ["Manage and coordinate multiple access points", "Replace every client network adapter", "Perform DNS resolution for the Internet", "Convert wireless signals into optical signals"],
    answer: 0,
    explanation: "A wireless LAN controller centralizes configuration, monitoring, and coordination of access points."
  },
  {
    id: "CN-D45",
    question: "Which network metric measures the amount of data successfully delivered per unit of time?",
    options: ["Throughput", "Latency", "Jitter", "Hop count"],
    answer: 0,
    explanation: "Throughput measures the actual rate of successful data delivery."
  },
  {
    id: "CN-D46",
    question: "A network has high bandwidth but applications still respond slowly. Which metric should be investigated first?",
    options: ["Latency", "MAC address length", "Subnet count", "DNS record type"],
    answer: 0,
    explanation: "High latency can cause slow application response even when substantial bandwidth is available."
  },
  {
    id: "CN-D47",
    question: "Which queue-management technique randomly drops packets before a queue becomes completely full to help signal congestion?",
    options: ["Random Early Detection", "Round Robin DNS", "Spanning Tree", "Address Resolution"],
    answer: 0,
    explanation: "RED probabilistically drops or marks packets before a queue becomes full to signal congestion early."
  },
  {
    id: "CN-D48",
    question: "What is the purpose of Multiprotocol Label Switching (MPLS)?",
    options: ["Forward packets using labels along predefined paths", "Replace all application protocols", "Assign MAC addresses dynamically", "Encrypt every Ethernet frame"],
    answer: 0,
    explanation: "MPLS forwards traffic using labels, enabling efficient traffic engineering and service separation."
  },
  {
    id: "CN-D49",
    question: "Which SDN component makes centralized forwarding decisions and communicates them to network devices?",
    options: ["SDN controller", "Ethernet repeater", "DNS client", "DHCP relay"],
    answer: 0,
    explanation: "The SDN controller manages network behavior and communicates forwarding instructions to data-plane devices."
  },
  {
    id: "CN-D50",
    question: "In network virtualization, what is the primary role of an overlay network?",
    options: ["Create logical network connectivity over an existing underlay network", "Replace physical network cables", "Eliminate all routing protocols", "Convert IPv4 addresses into MAC addresses"],
    answer: 0,
    explanation: "An overlay builds logical connectivity using encapsulation over an existing physical or underlay network."
  }
];



const computerNetworksQuestions = {
  Easy: easy,
  Medium: medium,
  Difficult: difficult
};

export default computerNetworksQuestions;