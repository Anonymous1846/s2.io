export const INTRO = {
  about_me: `I'm Sharath Sunil, a Java Spring Engineer with a passion for cybersecurity and software development.
My expertise lies in creating secure and reliable applications, and I'm dedicated to delivering high-quality solutions that meet the needs of today's evolving cybersecurity landscape.`,
  continuous_learning: `As a lifelong student, I'm committed to staying updated with the latest trends and technologies in the cybersecurity industry and softwared development. 
I'm always looking for opportunities to expand my knowledge and skills, ensuring that my expertise remains current and effective.`,
};

export const PROJECTS = [
  {
    title:
      "JVM Observatory - Runtime Profiling & Memory Leak Detection Framework",
    description: `Built a JVM observability platform using a JVMTI native agent (C++) with a lock-free SPSC ring buffer to capture allocation, GC lifecycle, and thread events with near-zero overhead (~5% runtime overhead), avoiding heap allocations in callbacks; designed a Kafka-based telemetry pipeline to stream allocation samples and GC metrics from instrumented JVMs to a centralized analysis service handling high-frequency events without blocking application threads; implemented bytecode instrumentation using ByteBuddy to intercept constructor calls and stream allocation stack traces into a concurrent tracking engine using ConcurrentHashMap and LongAdder; and exposed profiling insights via a Spring Boot REST API with a React dashboard for heap timelines, GC analysis, and leak detection, optimized for low latency and minimal GC interference.`,
    url: "https://github.com/Anonymous1846/JVM-Observatory-Runtime-Profiling-Memory-Leak-Detection-Framework",
    tech: ["Java", "Spring Boot", "Python3", "C++", "Kafka", "React"],
  },
  {
    title: "Threat Intelligence & Vulnerability Intelligence Platform",
    description: `Architected and built a distributed vulnerability intelligence platform processing 10M+ host scan records with sub-second query latency using optimized Elasticsearch pipelines, featuring a high-throughput asynchronous scan engine in Python (asyncio, raw SYN scanning) for large CIDR ranges, a Java-based CVE correlation service integrating NVD feeds with live host data to generate alerts via ActiveMQ, a distributed scan coordination system using leader election and consistent hashing to eliminate duplicate scans, and a real-time threat intelligence dashboard built with React, WebSockets, and Elasticsearch for interactive analysis of vulnerabilities and scan telemetry.`,
    url: "https://github.com/sharathsunil",
    tech: ["Java", "Spring Boot", "Python3", "Elasticsearch", "Kafka", "React"],
  },
  {
    title: "Optimus: Attack Path Analysis Platform",
    description: `Attack path analysis platform that ingests scan data from Nmap, Nessus, Burp Suite, Semgrep and BloodHound into a Neo4j property graph (with an in-memory fallback). It correlates findings across network, web API, application and identity layers to surface exploit chains from external entry points to high-value assets, ranks remediation by graph chokepoints instead of raw CVSS, enriches CVEs through NVD and maps paths to MITRE ATT&CK. A what-if sandbox lets teams simulate a patch and check whether the target is secured.`,
    url: "https://github.com/Anonymous1846/Optimus",
    tech: ["Python", "FastAPI", "Neo4j", "React", "TypeScript", "React Flow", "NVD API", "MITRE ATT&CK"],
  },
  {
    title: "ShockWave: GraphQL API Security Testing Framework",
    description: `Open-source command-line framework for automated GraphQL API security testing, built for education and authorized, defensive testing. It covers authorization bypass (IDOR/BOLA) with multi-role access-control matrices and cross-user response diffing, plus subscription (WebSocket) security, injection, denial of service, rate-limit bypass, schema drift and engine fingerprinting. It emits SARIF and exit codes for CI pipelines and was benchmarked against common open-source GraphQL scanners on Damn Vulnerable GraphQL App.`,
    url: "https://github.com/Anonymous1846/ShockWave",
    tech: ["Python", "GraphQL", "CLI", "SARIF", "CI/CD"],
  },
];

export const EXPERIENCE = [
  {
    title:
      "Innspark - Centre for Artificial Intelligence and Internet Studies, Amrita Vishwa Vidyapeetham",
    summary:
      "Backend security engineering for distributed systems, focusing on vulnerability assessment, real-time threat detection, and secure architecture design.",
    description: [
      "Designed and built SOAR automation workflows and Java-based detection services to automate incident response across internal and third-party security tools",
      "Redesigned SIEM alert pipeline using a modular, plug-and-play architecture for scalable integrations and high-throughput processing",
      "Reduced integration effort by 70% by creating standardized connectors and reusable workflow interfaces",
      "Developed NetFlow monitoring and SIEM analytics modules to process large-scale network telemetry data",
      "Built distributed orchestration components to support scalable security service deployments",
      "Conducted secure code reviews and fixed critical vulnerabilities (SSRF, CSRF, injection, IDOR, access control issues)",
    ],
    date: "August 2024 - Present",
    role: "Backend Security Engineer",
    tech: [
      "Java",
      "Spring",
      "Distributed Systems",
      "Burp Suite",
      "Elasticsearch",
      "Clickhouse",
      "ActiveMQ",
    ],
  },
  {
    title: "Ernst and Young, Bangalore",
    summary:
      "Led development of AI-driven solutions for healthcare, combining deep learning models with REST APIs for cancer detection and personalized treatment discovery.",
    description: [
      "Performed vulnerability assessments and penetration testing on web apps and enterprise systems",
      "Identified critical security issues and provided clear remediation recommendations",
      "Conducted API security testing aligned with OWASP Top 10 standards",
      "Automated VAPT reporting pipelines, reducing manual effort by 60%",
      "Worked with developers to fix vulnerabilities and improve secure coding practices",
    ],
    date: "July 2023 - April 2024",
    role: "Senior Analyst",
    tech: [
      "Burp Suite",
      "Kali Linux",
      "Python3",
      "MS Office Suite",
      "Nessus",
      "OWASP 10"
    ],
  },
  {
    title: "Ernst and Young, Bangalore",
    summary:
      "Supported cybersecurity operations through vulnerability assessments, security automation, and internal tooling development for client-facing applications.",
    description: [
      "Assisted in vulnerability assessments and penetration testing of web applications",
      "Helped identify security issues based on OWASP Top 10 guidelines",
      "Performed basic API security testing and black-box testing",
      "Supported automation of VAPT reports to reduce manual work",
      "Collaborated with teams to understand and fix security vulnerabilities",
    ],
    date: "Feb 2023 - July 2023",
    role: "Cybersecurity Intern",
    tech: [
      "Burp Suite",
      "Kali Linux",
      "Python3",
      "MS Office Suite"
    ],
  },
];
