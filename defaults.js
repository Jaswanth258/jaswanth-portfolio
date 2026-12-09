const DEFAULT_DATA = {
  "skills": [
    {
      "id": 1,
      "title": "Languages",
      "icon": "💻",
      "tags": [
        "Python",
        "Rust",
        "JavaScript",
        "TypeScript",
        "SQL",
        "C"
      ],
      "visible": true
    },
    {
      "id": 2,
      "title": "Frameworks & Libraries",
      "icon": "📦",
      "tags": [
        "React",
        "React Native",
        "FastAPI",
        "Node.js",
        "Tauri v2",
        "scikit-learn",
        "XGBoost",
        "HuggingFace"
      ],
      "visible": true
    },
    {
      "id": 3,
      "title": "ML / AI",
      "icon": "🧠",
      "tags": [
        "Supervised Learning",
        "RAG Pipelines",
        "FAISS",
        "Sentence Transformers",
        "SHAP",
        "ROUGE",
        "LLM Integration",
        "Agentic AI",
        "PyTorch"
      ],
      "visible": true
    },
    {
      "id": 4,
      "title": "Tools & Platforms",
      "icon": "🔧",
      "tags": [
        "Docker",
        "Git",
        "MongoDB",
        "Supabase",
        "PostgreSQL",
        "JWT Auth",
        "SSE Streaming"
      ],
      "visible": true
    },
    {
      "id": 5,
      "title": "CS Fundamentals",
      "icon": "🌐",
      "tags": [
        "System Design",
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
        "DSA",
        "Compiler Design"
      ],
      "visible": true
    }
  ],
  "projects": [
    {
      "id": 1,
      "title": "AI Research Agent",
      "badge": "AI agents",
      "description": "Compare a single research pipeline with a six-agent workflow that reviews papers and revises its draft.",
      "tech": [
        "Python",
        "FastAPI",
        "FAISS"
      ],
      "highlights": [
        "Ranks papers from arXiv",
        "Measures source coverage and ROUGE overlap",
        "Checks drafts through a separate critic"
      ],
      "categories": [
        "AI agents",
        "Research"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "ai",
      "github": "https://github.com/Jaswanth258/ai-research-agent"
    },
    {
      "id": 8,
      "title": "EPC Intelligence",
      "badge": "AI agents",
      "description": "Find the specification clauses that answer an engineering question and check supplier documents against them.",
      "tech": [
        "Python",
        "PDF parsing",
        "LLMs"
      ],
      "highlights": [
        "Selects clause headings before fetching full text",
        "Links answers to evidence for human review"
      ],
      "categories": [
        "AI agents",
        "Full stack"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "ai",
      "github": "https://github.com/Jaswanth258/AI-Data-Centre-EPC-Platform"
    },
    {
      "id": 5,
      "title": "Aadhya",
      "badge": "Research",
      "description": "A research prototype combining language processing, explicit rules and a classifier to explore symptom descriptions.",
      "tech": [
        "Python",
        "FastAPI",
        "NLP"
      ],
      "highlights": [
        "Includes API and scoring tests",
        "No clinical validation. Not for medical decisions."
      ],
      "categories": [
        "Research",
        "Machine learning"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "ai",
      "github": "https://github.com/Jaswanth258/aadhya"
    },
    {
      "id": 3,
      "title": "Traffic Demand Prediction",
      "badge": "Machine learning",
      "description": "Forecast demand across grid locations when the test period extends past the training window.",
      "tech": [
        "CatBoost",
        "LightGBM",
        "Ridge"
      ],
      "highlights": [
        "Public score improved from 83.270 to 91.590",
        "Documented target leakage in a later experiment"
      ],
      "categories": [
        "Machine learning",
        "Competitions"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "ml",
      "github": "https://github.com/Jaswanth258/Trafic-Demand-Prediction"
    },
    {
      "id": 4,
      "title": "F1 Race Prediction",
      "badge": "Machine learning",
      "description": "Predict finishing positions and compare stacking, boosted trees and a neural network across race submissions.",
      "tech": [
        "PyTorch",
        "LightGBM",
        "XGBoost"
      ],
      "highlights": [
        "Public leaderboard MAE fell from 3.714 to 3.095",
        "Compared six submissions on the same competition metric"
      ],
      "categories": [
        "Machine learning",
        "Competitions"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "ml",
      "github": "https://github.com/Jaswanth258/f1-race-prediction"
    },
    {
      "id": 7,
      "title": "Relay Campaign Events",
      "badge": "Backend",
      "description": "Count events and unique contacts when clients send duplicate, concurrent or out-of-order requests.",
      "tech": [
        "Go",
        "HTTP",
        "RWMutex"
      ],
      "highlights": [
        "Preserves the first event when retries conflict",
        "Tests concurrent submissions and partial batches",
        "In-memory storage resets on restart"
      ],
      "categories": [
        "Backend",
        "Systems"
      ],
      "featured": true,
      "visible": true,
      "icon": "📁",
      "category": "tool",
      "github": "https://github.com/Jaswanth258/relay-campaign-events-submission"
    },
    {
      "id": 9,
      "title": "Duality · DeepThinkers",
      "badge": "Computer vision",
      "description": "Segment off-road scenes pixel by pixel using a U-Net.",
      "tech": [
        "Python",
        "U-Net",
        "PyTorch"
      ],
      "highlights": [
        "Combines Dice and focal losses",
        "Evaluates class overlap with IoU"
      ],
      "categories": [
        "Computer vision",
        "Competitions"
      ],
      "featured": false,
      "visible": true,
      "icon": "📁",
      "category": "ml",
      "github": "https://github.com/Jaswanth258/Duality_Hackathon_FinalDraft_DeepThinkers"
    },
    {
      "id": 2,
      "title": "AgriYield Predictor",
      "badge": "Machine learning",
      "description": "Compare crop yield models using environmental and soil data. This internship project is linked to a fork.",
      "tech": [
        "FastAPI",
        "SHAP",
        "scikit-learn"
      ],
      "highlights": [
        "Selects the best individual pipeline by validation R²",
        "Explains feature contributions with SHAP"
      ],
      "categories": [
        "Machine learning",
        "Full stack"
      ],
      "featured": false,
      "visible": true,
      "icon": "📁",
      "category": "ml",
      "github": "https://github.com/Jaswanth258/AgriYield-Predictor-Forecasting-Crop-Yield-Using-Environmental-and-Soil-Data"
    },
    {
      "id": 6,
      "title": "Hall Management Portal",
      "badge": "Full stack",
      "description": "A hostel portal with student and administrator views.",
      "tech": [
        "HTML",
        "JavaScript",
        "Express"
      ],
      "highlights": [
        "Student registration and sign-in",
        "Administrative fee management"
      ],
      "categories": [
        "Full stack",
        "Backend"
      ],
      "featured": false,
      "visible": true,
      "icon": "📁",
      "category": "fullstack",
      "github": "https://github.com/Jaswanth258/HMCPortal"
    },
    {
      "id": 10,
      "title": "Food Calorie Estimator",
      "badge": "Computer vision",
      "description": "Explore food classification and calorie estimates through a web interface.",
      "tech": [
        "Python",
        "Vision Transformer"
      ],
      "highlights": [
        "Includes a custom classifier and a pretrained model path",
        "Estimates depend on the food label and portion size"
      ],
      "categories": [
        "Computer vision",
        "Full stack"
      ],
      "featured": false,
      "visible": true,
      "icon": "📁",
      "category": "ml",
      "github": "https://github.com/Jaswanth258/PRODIGY_ML_05"
    }
  ],
  "experience": [
    {
      "id": 1,
      "title": "ML Intern",
      "company": "Infosys Springboard — Virtual Internship",
      "date": "Feb 2026 — Mar 2026",
      "points": [
        "Compared crop yield models and saved the best-performing pipeline",
        "Implemented SHAP for model interpretability",
        "Analyzed soil NPK levels, temperature, and rainfall",
        "Designed FastAPI backend with weather API integration"
      ],
      "visible": true
    }
  ],
  "education": [
    {
      "id": 1,
      "title": "B.Tech — Computer Science & Engineering",
      "institution": "RGUKT — IIIT-AP, RK Valley",
      "date": "2023 — Present",
      "gpa": "CGPA: 9.1 / 10.0",
      "details": "DSA, OOP, Machine Learning, OS, DBMS, Computer Networks, Compiler Design",
      "visible": true
    },
    {
      "id": 2,
      "title": "Pre-University — MPC",
      "institution": "RGUKT — IIIT-AP, RK Valley",
      "date": "2021 — 2023",
      "gpa": "CGPA: 10.0 / 10.0 — Perfect Score",
      "details": "",
      "visible": true
    },
    {
      "id": 3,
      "title": "SSC",
      "institution": "Sri Chaitanya Talent School, Anantapur",
      "date": "2020 — 2021",
      "gpa": "600 / 600 — Perfect Score",
      "details": "",
      "visible": true
    }
  ],
  "certifications": [
    {
      "id": 1,
      "title": "Google Cloud Arcade — Legend Tier",
      "issuer": "Google Cloud • 2025",
      "icon": "☁️",
      "description": "Completed all GCP challenge tracks with peer-learning sessions on cloud architecture and scalable AI deployments.",
      "visible": true
    },
    {
      "id": 2,
      "title": "AI Search Methods & Problem Solving",
      "issuer": "NPTEL — IIT Madras",
      "icon": "🧠",
      "description": "Certified in heuristics, intelligent system design, and search algorithms.",
      "visible": true
    },
    {
      "id": 3,
      "title": "Cloud Computing",
      "issuer": "NPTEL — IIT Kharagpur",
      "icon": "🌐",
      "description": "Certified in distributed computing, virtualization, and cloud service models.",
      "visible": true
    },
    {
      "id": 4,
      "title": "Deep Learning",
      "issuer": "NPTEL — IIT Madras",
      "icon": "🔬",
      "description": "Neural network architectures, optimization, and training methodologies.",
      "visible": true
    }
  ],
  "about": {
    "greeting": "👋 Hello, I'm",
    "name": "Jaswanth Yadav Keerthi",
    "tagline": "Agentic software engineer",
    "bio": "I’m a final-year computer science student at RGUKT, RK Valley. I like working on the parts of AI systems that are easy to miss in a demo. How do you check a research summary? What happens when a forecast has to go beyond the training data?",
    "stats": [
      {
        "value": "9.1",
        "label": "CGPA / 10.0",
        "suffix": ""
      },
      {
        "value": "7",
        "label": "Projects Built",
        "suffix": "+"
      },
      {
        "value": "4",
        "label": "Certifications",
        "suffix": "+"
      },
      {
        "value": "1",
        "label": "ML Internship",
        "suffix": ""
      }
    ]
  },
  "blog": [
    {
      "id": 1,
      "title": "How six agents review a research question",
      "description": "A planner splits a question into searches. The researcher gathers papers from arXiv, while the reviewer checks their relevance. The trend analyst looks for recurring ideas. A writer combines the evidence and a critic checks the draft. A useful test is to pick one claim and follow it back to the paper. A fluent summary alone cannot tell you whether that link holds.",
      "tag": "Engineering notes",
      "icon": "📝",
      "status": "published",
      "visible": true
    },
    {
      "id": 2,
      "title": "Why a traffic forecast needs a time split",
      "description": "A random split can put observations from the same week into both training and validation. That makes it hard to tell whether a model can predict a later period. Holding out the latest dates exposes a problem with tree models. Beyond the largest observed time value, the prediction can stay flat. A linear correction can extend a trend, but it also needs testing when the trend reverses.",
      "tag": "Engineering notes",
      "icon": "📝",
      "status": "published",
      "visible": true
    },
    {
      "id": 3,
      "title": "What a crop yield explanation can tell you",
      "description": "SHAP breaks a prediction into contributions relative to a baseline. If rainfall contributes positively, the model associated those conditions with a higher yield for this example. That alone does not show that adding more water will improve the harvest. Soil, temperature and season can all change the interpretation.",
      "tag": "Engineering notes",
      "icon": "📝",
      "status": "published",
      "visible": true
    }
  ],
  "contact": {
    "email": "jaswanthy258@gmail.com",
    "phone": "+91 7989456353",
    "github": "https://github.com/Jaswanth258",
    "linkedin": "https://www.linkedin.com/in/jaswanthyadavkeerthi07"
  }
};
