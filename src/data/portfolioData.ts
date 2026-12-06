export interface Project {
  index: string;
  id: string;
  title: string;
  description: string;
  category: string;
  stack: string[];
  github: string;
  live?: string;
  visualType:
    | "cnn-foliage"
    | "mri-classifier"
    | "gan-forensics"
    | "t5-transformer"
    | "rag-pdf"
    | "stylometry"
    | "linear-regression"
    | "log-pipeline"
    | "resume-match";
  color: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PERSONAL_INFO = {
  name: "Yugank Dhanderiya",
  pitch: "AI & Machine Learning Engineer building deep learning architectures, computer vision models, and neural systems.",
  location: "Jaipur, Rajasthan, India",
  aboutText: [
    "I am a Computer Science & Engineering student specializing in AI & Machine Learning based in Jaipur, India. My engineering focus is on understanding neural architectures from their mathematical foundations to deployed, low-latency applications.",
    "From fine-tuning T5 transformers and building retrieval-augmented generation systems to training CNN classifiers on medical scans and agricultural data, I learn by building end-to-end projects.",
    "Driven by an obsession with how machine intelligence represents the world, I continuously explore the intersection of computer vision, language representations, and scalable model serving.",
  ],
  education: "B.Tech in Computer Science & Engineering (AI & ML) • 2025 – 2029",
  links: {
    github: "https://github.com/YugankDh",
    linkedin: "https://www.linkedin.com/in/yugank-dhanderiya-9366b1377/",
    email: "yugank.dhanderiya@gmail.com",
  },
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    id: "log-classification",
    title: "Hybrid Log Classification System",
    description:
      "Three-tier log classifier that routes each log through regex rules, Sentence-Transformer embeddings, and an LLM fallback via Groq, served as a FastAPI service.",
    category: "ML Systems & LLMs",
    stack: ["FastAPI", "Sentence-Transformers", "Groq LLM", "Regex", "Python"],
    github: "https://github.com/YugankDh/logs-classification",
    visualType: "log-pipeline",
    color: "#f97316",
  },
  {
    index: "02",
    id: "resume-match-ai",
    title: "ResumeMatch AI",
    description:
      "Upload a resume PDF and paste a job description to get an LLM-based match score, summary, missing skills, and improvement suggestions.",
    category: "GenAI & LLMs",
    stack: ["LangChain", "ChatGroq", "Streamlit", "pdfplumber", "Python"],
    github: "https://github.com/YugankDh/resume_screening_2.0",
    live: "https://resumescreening20-bwhpez4csnneiwpvcmvcsr.streamlit.app/",
    visualType: "resume-match",
    color: "#facc15",
  },
  {
    index: "03",
    id: "study-buddy",
    title: "Study Buddy RAG Engine",
    description:
      "Retrieval-Augmented Generation (RAG) assistant allowing students to query PDF documents with grounded page-level source citations.",
    category: "GenAI & RAG",
    stack: ["Streamlit", "Vector Embeddings", "LangChain", "RAG", "Python"],
    github: "https://github.com/YugankDh/studdy-buddy",
    live: "https://studdy-buddy-yugank.streamlit.app/",
    visualType: "rag-pdf",
    color: "#10b981",
  },
  {
    index: "04",
    id: "text-summarizer",
    title: "T5 Abstractive Text Summarizer",
    description:
      "Fine-tuned Google T5-Small sequence-to-sequence transformer model for condensing long-form technical research and articles.",
    category: "NLP & Transformers",
    stack: ["Hugging Face", "T5-Small", "PyTorch", "Transformers", "Python"],
    github: "https://github.com/YugankDh/text-summarization",
    live: "https://text-summarization-yugank.streamlit.app/",
    visualType: "t5-transformer",
    color: "#3b82f6",
  },
  {
    index: "05",
    id: "brain-tumor",
    title: "Brain Tumor MRI Diagnostic",
    description:
      "CNN-based automated classifier trained on 5,600 MRI brain scans to detect Glioma, Meningioma, Pituitary tumors, and normal tissue.",
    category: "Medical AI",
    stack: ["TensorFlow", "Keras", "CNN", "Flask API", "Kaggle Dataset"],
    github: "https://github.com/YugankDh/Brain-tumor-classification",
    live: "https://brain-tumor-classification-9t86.onrender.com/",
    visualType: "mri-classifier",
    color: "#00e5ff",
  },
  {
    index: "06",
    id: "potato-disease",
    title: "Potato Leaf Pathology Classifier",
    description:
      "Deep Learning CNN web application classifying early blight, late blight, and healthy foliage with real-time web inference.",
    category: "Computer Vision",
    stack: ["TensorFlow", "Keras", "CNN", "FastAPI", "Python"],
    github: "https://github.com/YugankDh/potato-disease",
    live: "https://potato-leaf-disease-classification-q05x.onrender.com",
    visualType: "cnn-foliage",
    color: "#00f5c4",
  },
  {
    index: "07",
    id: "ai-fake-face",
    title: "AI vs Fake Face Detector",
    description:
      "MobileNetV2 transfer learning pipeline trained on StyleGAN3 real vs synthetic facial datasets to isolate generative artifacts.",
    category: "Generative Forensics",
    stack: ["MobileNetV2", "Transfer Learning", "StyleGAN3", "OpenCV", "Python"],
    github: "https://github.com/YugankDh/AI_vs_fake_face_classification",
    live: "https://aivsfakefaceclassification-yugank.streamlit.app/",
    visualType: "gan-forensics",
    color: "#a855f7",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Deep Learning",
    skills: ["PyTorch", "TensorFlow", "Keras", "CNN Architectures", "Backpropagation", "Transfer Learning"],
  },
  {
    category: "Computer Vision",
    skills: ["OpenCV", "MobileNetV2", "Image Classification", "Feature Extraction", "Medical Imaging"],
  },
  {
    category: "NLP & Generative AI",
    skills: ["Transformers", "T5-Small", "RAG Pipelines", "Vector Embeddings", "Hugging Face", "Stylometry"],
  },
  {
    category: "ML Frameworks & Serving",
    skills: ["Scikit-Learn", "Streamlit", "FastAPI", "Flask", "Python", "NumPy & Pandas"],
  },
];