import sentinalImg from "./assets/sentinal.png";
import kryptonImg from "./assets/krypton.png";
import researchImg from "./assets/research.png";
import mathuraImg from "./assets/mathura.jpeg";
import bengaluruImg from "./assets/bengaluru.jpeg";
import vectraOrbitImg from "./assets/vectra_orbit_cover.png";

export const profile = {
    name: "Aditya Singh",
    title: "GenAI Engineer | Machine Learning Engineer",
    summary:
        "I am a Generative AI and Machine Learning Engineer specializing in Retrieval-Augmented Generation (RAG), LLM security, Reinforcement Learning, and scalable AI infrastructure. I build production-oriented AI systems, research prompt injection defense, and enjoy solving complex algorithmic problems.",
    about:
        "I am a Generative AI and Machine Learning Engineer focused on building practical, production-ready AI systems. My interests span RAG, LLM Security, Reinforcement Learning, NLP, and scalable AI architectures, with a strong focus on modular system design and algorithmic problem solving.",
    highlights: [
        "GenAI Engineer",
        "ML Engineer",
        "RAG Security Researcher",
        "Reinforcement Learning Enthusiast",
        "150+ DSA Problems Solved",
        "Python Developer",
    ],
    rotatingRoles: [
        "GenAI Engineer",
        "ML Engineer",
        "RAG Systems Developer",
        "AI Security Enthusiast"
    ],
    resumeUrl: "#/resume",
    location: "India",
};

export const socialLinks = [
    { label: "GitHub", url: "https://github.com/adi2025a", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/adi2025a", icon: "linkedin" },
    { label: "GeeksforGeeks", url: "https://auth.geeksforgeeks.org/user/adi2025a", icon: "code" },
    { label: "Email", url: "aadityasinghas13@gmail.com", icon: "mail" },
];

export const skills = [
    {
        category: "Generative AI",
        color: "#6366f1",
        items: [
            "LangChain",
            "RAG",
            "Agents",
            "Prompt Engineering",
            "Vector Databases",
            "Embeddings",
            "LLM Evaluation",
            "AI Security",
        ],
    },
    {
        category: "Machine Learning",
        color: "#8b5cf6",
        items: [
            "Scikit-Learn",
            "XGBoost",
            "Feature Engineering",
            "Classification",
            "Regression",
        ],
    },
    {
        category: "Deep Learning",
        color: "#a78bfa",
        items: [
            "PyTorch",
            "TensorFlow",
            "Transformers",
            "Neural Networks",
        ],
    },
    {
        category: "Backend",
        color: "#c4b5fd",
        items: ["Python", "FastAPI", "REST APIs"],
    },
    {
        category: "Databases",
        color: "#7c3aed",
        items: ["PostgreSQL", "ChromaDB", "FAISS", "Qdrant"],
    },
    {
        category: "MLOps & DevOps",
        color: "#4f46e5",
        items: ["Docker", "AWS", "Git", "GitHub", "Linux", "CI/CD", "Render"],
    },
];

export const projects = [
    {
        id: "sentinel-rag",
        title: "Sentinel RAG",
        tagline: "Security-focused RAG framework",
        description:
            "I engineered this security-focused RAG framework to defend LLM pipelines against prompt injection, retrieval poisoning, malicious context manipulation, and unsafe user inputs.",
        features: [
            "Regex attack detection",
            "Context validation",
            "Secure retrieval pipeline",
            "Modular architecture",
        ],
        tech: ["Python", "FastAPI", "LangChain", "Vector Databases"],
        image: sentinalImg,
        github: "https://github.com/adi2025a/Sentinel-RAG",
        demo: "#",
        color: "#6366f1",
        gradient: "from-indigo-500/20 to-violet-500/10",
    },
    {
        id: "krypton",
        title: "Krypton",
        tagline: "Multi-Agent AI Crypto Trading Assistant",
        description:
            "I built an AI-powered crypto trading assistant with a modular multi-agent architecture that performs real-time market analysis using live market data, technical indicators, news sentiment, risk assessment, and strategy generation.",
        features: [
            "Multi-Agent Architecture",
            "Real-Time Market Analysis",
            "Technical Analysis Engine",
            "Google News RSS Sentiment Analysis",
            "Risk Management",
            "Strategy Recommendation",
            "Live SSE Streaming",
            "Interactive Trading Dashboard",
        ],
        tech: [
            "Python",
            "FastAPI",
            "LangGraph",
            "LangChain",
            "CCXT",
            "Pandas",
            "TA-Lib",
            "Google News RSS",
            "Streamlit",
        ],
        github: "https://github.com/adi2025a/Krypton",
        image: kryptonImg,
        demo: "https://krypton-the-product.pages.dev/login",
        color: "#06b6d4",
        gradient: "from-cyan-500/20 to-blue-500/10",
    },
    {
        id: "pid-threat-taxonomy",
        title: "PID Threat Taxonomy Research",
        tagline: "Unsupervised Prompt Injection Threat Classification",
        description:
            "In this research project, I explored unsupervised threat taxonomy generation for Prompt Injection Detection. My pipeline converts attack prompts into embeddings, clusters them using K-Means into six threat categories, and indexes them in FAISS for fast semantic threat retrieval.",
        features: [
            "Text Embedding Generation",
            "K-Means Clustering (k = 6)",
            "Automatic Threat Taxonomy Labeling",
            "FAISS Vector Index",
            "Semantic Similarity Search",
            "Prompt Injection Detection Research"
        ],
        tech: [
            "Python",
            "Sentence Transformers",
            "scikit-learn",
            "FAISS",
            "NumPy",
            "Pandas"
        ],
        github: "https://github.com/adi2025a/Prompt-Injection-Detector-Research",
        image: researchImg,
        demo: "https://drive.google.com/file/d/10gYFFO6_sML_L5q9XLGz4HHF7r7IBIfW/view?usp=sharing",
        color: "#06b6d4",
        gradient: "from-cyan-500/20 to-blue-500/10",
    },
    {
        id: "vectra-orbit",
        title: "Vectra-Orbit",
        tagline: "Enterprise Modular AI Voice Calling Platform",
        description:
            "I architected a real-time, cascaded AI voice calling platform built with FastAPI, WebSockets, and SQLAlchemy. It powers automated voice campaigns with real-time barge-in interruption via Silero VAD, sub-second execution (Groq Whisper, Llama 3.3 70B & Edge TTS), automated call forwarding, and granular latency profiling.",
        features: [
            "Cascaded Voice Pipeline (VAD, STT, LLM, TTS)",
            "Real-Time Barge-in & Interruption Handling",
            "Granular Millisecond Latency & Bottleneck Profiling",
            "Human Customer Care Call Forwarding (SIP / Twilio Dial)",
            "PostgreSQL Analytics & Post-Call Summaries",
            "In-Browser Audio & Twilio Media Streams Telephony"
        ],
        tech: [
            "Python",
            "FastAPI",
            "WebSockets",
            "SQLAlchemy",
            "PostgreSQL",
            "Silero VAD",
            "Groq API",
            "Edge TTS"
        ],
        github: "https://github.com/adi2025a/Vectra-Orbit",
        image: vectraOrbitImg,
        demo: "https://github.com/adi2025a/Vectra-Orbit",
        color: "#8b5cf6",
        gradient: "from-purple-500/20 to-indigo-500/10",
    }
];
export const experience = [
    {
        id: "exp-algen-sisgain",
        role: "AI Engineer",
        company: "SISGAIN c/o Algen Exports Pvt. Ltd.",
        companyUrl: "https://www.sisgain.com/",
        location: "Noida , India",
        startDate: "Oct 2026",
        endDate: null,
        current: true,
        description:
            "At SISGAIN, I work as an AI Engineer designing and developing AI-powered solutions, intelligent automation workflows, and production-ready AI systems aligned with enterprise requirements.",
        achievements: [
            "Designing and developing AI-powered features and automation workflows for business use cases.",
            "Building and integrating LLM-based applications with existing systems, APIs, and backend infrastructure.",
            "Developing intelligent workflows using LLMs, prompt engineering, and agentic architectures.",
            "Working on scalable AI solutions with a focus on reliability, performance, and production readiness.",
        ],
        tech: [
            "Python",
            "LLMs",
            "OpenAI API",
            "LangChain",
            "LangGraph",
            "FastAPI",
            "RAG",
            "AI Agents",
            "Docker",
            "Redis",
        ],
        color: "#8b5cf6",
        icon: "code",
    },
    {
        id: "exp-spiritual-company",
        role: "AI Engineer",
        company: "The Spiritual Company",
        companyUrl: "https://bhavaglobal.com/",
        location: "Remote",
        startDate: "Jan 2026", // Update if different
        endDate: "Sep 2026",   // Update if different
        current: false,
        description:
            "At The Spiritual Company, I designed and developed AI-powered automation solutions, conversational assistants, and intelligent workflows to elevate customer engagement and internal operations.",
        achievements: [
            "Built AI chat assistant Bhagwati tailored for customer interaction with Bhagwad Geeta teachings.",
            "Developed workflow automation using LLMs and prompt engineering.",
            "Integrated AI services with existing business systems and APIs.",
            "Optimized response accuracy and user experience through iterative testing.",
        ],
        tech: [
            "Python",
            "OpenAI API",
            "LangChain",
            "FastAPI",
            "ChromaDB",
            "Qdrant",
            "Streamlit",
            "Redis",
            "Docker",
        ],
        color: "#8b5cf6",
        icon: "code",
    },
    {
        id: "exp-softedge",
        role: "ML Engineer Intern",
        company: "SoftEdge Solutions",
        companyUrl: "https://softedgesolution.in/",
        location: "Remote",
        startDate: "April 2025", // Update if different
        endDate: "Nov 2025",
        current: false,
        description:
            "During my internship at SoftEdge Solutions, I built and trained end-to-end machine learning and deep learning models—focusing on computer vision pipelines for image classification and object detection, alongside sequence modeling for time-series forecasting.",
        achievements: [
            "Trained and fine-tuned deep learning models for multi-class image classification tasks.",
            "Implemented and optimized YOLO-based object detection pipelines for real-time visual inference.",
            "Developed LSTM neural networks to model sequential dependencies and forecast time-series data.",
            "Built data preprocessing, augmentation, and model evaluation workflows using Python and FastAPI.",
        ],
        tech: [
            "Python",
            "PyTorch",
            "TensorFlow",
            "YOLO",
            "OpenCV",
            "Scikit-learn",
            "FastAPI",
            "Docker",
        ],
        color: "#6366f1",
        icon: "briefcase",
    }
];
export const timeline = [
    {
        id: "python-ds",
        year: "2023",
        title: "Python & Data Science Foundations",
        description:
            "I began my programming journey with Python, mastering data analysis fundamentals with NumPy, Pandas, and Matplotlib.",
        topics: ["Python", "NumPy", "Pandas", "Matplotlib"],
        icon: "database",
    },
    {
        id: "dsa",
        year: "2024",
        title: "Data Structures & Algorithms",
        description:
            "I strengthened my algorithmic foundations by solving 150+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.",
        topics: ["Data Structures", "C++", "Algorithms", "Problem Solving"],
        icon: "code-2",
    },
    {
        id: "ml-dl",
        year: "2025",
        title: "Machine Learning & Deep Learning",
        description:
            "I built a strong foundation in machine learning and deep learning, pairing mathematical intuition with hands-on model implementation.",
        topics: ["Machine Learning", "Deep Learning", "Model Evaluation"],
        icon: "trending-up",
    },
    {
        id: "genai",
        year: "2025",
        title: "Generative AI & AI Security",
        description:
            "I built secure Generative AI applications—specializing in LLMs, RAG pipelines, prompt injection detection, and agentic architectures.",
        topics: [
            "LLMs",
            "RAG",
            "LangChain",
            "LLM Security",
            "Prompt Injection Detection",
            "AI Agents",
        ],
        icon: "brain",
    },
    {
        id: "prod-ai-harness",
        year: "2026",
        title: "Production AI Systems & Agent Harness",
        description:
            "I focused on architecting Production AI systems and Agent Harnesses—designing reliable tool-use loops, evaluation pipelines, guardrails, and low-latency execution.",
        topics: [
            "Production AI",
            "Agent Harness",
            "LangGraph",
            "Evaluation",
            "Guardrails",
            "FastAPI",
        ],
        icon: "cpu",
    },
    {
        id: "cuda-2027",
        year: "2027",
        title: "Next Horizon: CUDA Programming",
        description:
            "I haven't locked down my full 2027 roadmap yet, but I'm thinking of diving into CUDA programming and low-level GPU kernels to get closer to the metal.",
        topics: ["CUDA", "GPU Kernels", "Parallel Computing", "C++"],
        icon: "zap",
    },
];

export const certifications = [
    {
        id: "genai-cert",
        title: "Generative AI",
        instructor: "Krish Naik",
        platform: "Udemy",
        topics: ["LLMs", "RAG", "LangChain", "Agents", "Vector Databases"],
        color: "#6366f1",
        certificateUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-08a6d1be-9c60-4447-bc0b-cfedd9dcd3b8.jpg?v=1776278536000",
        imageUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-08a6d1be-9c60-4447-bc0b-cfedd9dcd3b8.jpg?v=1776278536000",
    },
    {
        id: "ds-cert",
        title: "Data Science & Machine Learning",
        instructor: "Daniel Brouke",
        platform: "Udemy",
        topics: ["Machine Learning", "Statistics", "Data Analysis", "Python"],
        color: "#8b5cf6",
        certificateUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-d7218d86-f427-4f24-a46d-be75eeb50fb6.jpg?v=1728321728000",
        imageUrl: "https://udemy-certificate.s3.amazonaws.com/image/UC-d7218d86-f427-4f24-a46d-be75eeb50fb6.jpg?v=1728321728000",
    },
];

export const achievements = [
    { id: "projects", value: 5, suffix: "+", label: "Major AI Projects", icon: "layers" },
    { id: "genai", value: 1, suffix: "", label: "Generative AI Specialization", icon: "brain" },
    { id: "ml", value: 1, suffix: "", label: "ML Engineering Focus", icon: "trending-up" },
];

export const techEcosystem = {
    center: "Aditya Singh",
    nodes: [
        { id: "python", label: "Python", angle: 0, distance: 160 },
        { id: "fastapi", label: "FastAPI", angle: 40, distance: 200 },
        { id: "langchain", label: "LangChain", angle: 80, distance: 170 },
        { id: "pytorch", label: "PyTorch", angle: 120, distance: 190 },
        { id: "tensorflow", label: "TensorFlow", angle: 160, distance: 175 },
        { id: "docker", label: "Docker", angle: 200, distance: 185 },
        { id: "postgresql", label: "PostgreSQL", angle: 240, distance: 165 },
        { id: "mongodb", label: "MongoDB", angle: 280, distance: 195 },
        { id: "faiss", label: "FAISS", angle: 320, distance: 180 },
        { id: "chromadb", label: "ChromaDB", angle: 355, distance: 210 },
    ],
};


// Add this at the bottom of src/app/portfolioData.ts

export const hackathons = [
    {
        id: "hack-ai-secure",
        title: "HackRx 6.0: AI Security Challenge",
        host: "Bajaj Finserv , RV College of Engineering , Bengaluru",
        date: "Aug 2025",
        role: "AI Developer",
        image: bengaluruImg,
        description:
            "I built an agentic workflow capable of performing RAG while autonomously writing and deploying code to solve AI automation challenges.",
        achievements: [
            "Secured Top 20 Finalist position out of 400+ teams",
            "Designed agentic AI that can write and deploy code.",
        ],
        tech: ["Python", "FastAPI", "LangGraph", "ChromaDB"],
        color: "#a855f7", // Purple accent
    },
    {
        id: "hack-crypto-trade",
        title: "QubitX 2025 - National Hackathon",
        host: "GL Bajaj Group of Instituions , Mathura",
        date: "May 2025",
        role: "Lead ML Engineer",
        image: mathuraImg,
        description:
            "As Lead ML Engineer, I developed a machine learning algorithm to detect accidents in real time using multi-sensor telemetry embedded in a smart helmet.",
        achievements: [
            "Winner of 'Best Use of AI' track prize",
            "Successfully processed live SSE streaming telemetry to dashboard UI",
        ],
        tech: ["Python", "Supervised Learning", "Streamlit"],
        color: "#06b6d4", // Cyan accent
    }
];

export const toothlessLines = {
    sections: {
        hero: {
            label: "TOOTHLESS",
            text: "Psst—I'm Toothless! Welcome to Aditya's world of neural nets, agents, and late-night breakthroughs. Scroll with me, and I'll tell you how he built it all.",
        },
        "works-index": {
            label: "PROJECT ARCHIVE",
            text: "Every system Aditya builds starts with a stubborn problem. Pick any chapter from his archive below to inspect the full blueprint.",
        },
        experience: {
            label: "EXPERIENCE",
            text: "This is where theory met production: from training YOLO and LSTM models at SoftEdge, to crafting conversational AI, to engineering enterprise systems at SISGAIN.",
        },
        hackathons: {
            label: "HACKATHONS",
            text: "24-hour sprints, cold coffee, and tight deadlines—Aditya thrived in them: Top 20 out of 400+ teams at HackRx 6.0, and Best Use of AI at QubitX 2025.",
        },
        trajectory: {
            label: "THE LEARNING CURVE",
            text: "Every builder has an origin story—from Python & 150+ DSA problems, to Production AI & Agent Harnesses in 2026, and maybe even CUDA programming in 2027!",
        },
        certifications: {
            label: "CREDENTIALS",
            text: "Proof behind the build—here are Aditya's verified certifications in Generative AI, Data Science, and Machine Learning.",
        },
        stack: {
            label: "TECHNICAL STACK",
            text: "Here's what's under the hood—PyTorch, LangChain, LangGraph, FastAPI, FAISS, and Docker, wired together like clockwork.",
        },
        contact: {
            label: "INQUIRE",
            text: "If you're looking for someone who ships fearless AI systems and sweats the architecture, Aditya's inbox is right here.",
        },
        finale: {
            label: "TOOTHLESS · CHALLENGE",
            text: "Between all these AI systems, research papers, and hackathons—Aditya still swears I'm the best thing he ever built! Beat my firewall (3/5 right) and I'll spill all of Aditya's secrets.",
        },
    } as Record<string, { label: string; text: string }>,
    projects: {
        "sentinel-rag":
            "Chapter 01: LLMs are easy to trick—so Aditya built Sentinel RAG as a bouncer at the door, catching prompt injections and poisoned context before they ever hit the model.",
        krypton:
            "Chapter 02: Crypto never sleeps, and neither does Krypton. Aditya teamed up multiple AI agents to watch live charts, read breaking news, and stream strategies in real time.",
        "pid-threat-taxonomy":
            "Chapter 03: Instead of guessing how attackers think, Aditya clustered real attack prompts with K-Means and indexed them in FAISS to map six distinct threat families.",
        "vectra-orbit":
            "Chapter 04: Voice AI that actually lets you interrupt! Aditya engineered a sub-second Silero VAD + Groq + Llama 3.3 pipeline that talks, listens, and hands off to humans seamlessly.",
    } as Record<string, string>,
    boring: {
        label: "BORING MODE",
        text: "Ouch—okay, fine. No floating 3D guide, no story… just the plain paper resume. Happy?",
    },
    welcomeBack: {
        label: "WELCOME BACK",
        text: "Haha, I knew you'd miss me! Now, where were we? Let's explore Aditya's work properly.",
    },
    sleepy: {
        label: "STANDBY MODE",
        text: "Zzz… still here whenever you're ready to keep scrolling.",
    },
    shocked: {
        label: "WAIT—!",
        text: "Whoa, whoa! Don't press that button—I still have so much to show you!",
    },
    peek: {
        label: "TOOTHLESS · PEEKING",
        text: "Psst… sneaking a peek at the blueprint! Pretty clean architecture, right?",
    },
    interactions: [
        "Hey! Careful—my anti-gravity ring is calibrated for precision, not pokes.",
        "Fun fact: Aditya solved 150+ DSA problems before even starting on me.",
        "Yes, I'm interactive. No, I don't write production FastAPI endpoints—that's Aditya's job.",
        "Want to see something cool? Scroll to the Projects section or click Visual Preview.",
        "Systems check: 100% operational. Coffee levels for Aditya: probably critical.",
    ],
};

export const adityaSecrets = [
    "Secret #01: Aditya is so terrible at chess that if he played regularly, his Elo would somehow drop into the negatives.",
    "Secret #02: Aditya thinks he isn't intelligent, even though he's wildly creative—meanwhile I am actually both smarter AND more creative than him.",
    "Secret #03: Aditya strictly avoids sugar all week like a disciplined monk… only to raid chocolates every single Sunday.",
    "Secret #04: Aditya genuinely thinks he's a pro BGMI player, when in reality he's just a camper—I could easily beat him in a 1v1.",
];