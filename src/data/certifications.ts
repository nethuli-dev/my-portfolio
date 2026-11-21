/* Certification media assets (Images & PDFs) */
import sliitCertImg from '../assets/certifications/1790832507085.jpeg'
import mongoCertImg from '../assets/certifications/1787287216063.jpeg'
import kaggleMlImg from '../assets/certifications/Nethuli Dhanapala - Intermediate Machine Learning.png'
import kagglePandasImg from '../assets/certifications/Nethuli Dhanapala - Pandas.png'
import ciscoPythonImg from '../assets/certifications/python-essentials-1.1.png'
import ciscoPythonPdf from '../assets/certifications/PythonEssentials1Update20260908-19-yjyhdo.pdf'

/* DataCamp Certificate PDFs */
import datacampBuildingApisPdf from '../assets/certifications/certificate-3.pdf'
import datacampLlmConceptsPdf from '../assets/certifications/certificate-4.pdf'
import datacampLangChainPdf from '../assets/certifications/certificate-5.pdf'
import datacampRagLangChainPdf from '../assets/certifications/certificate-6.pdf'
import datacampAiAgentsPdf from '../assets/certifications/certificate-7.pdf'
import datacampLlmOpsPdf from '../assets/certifications/certificate-8.pdf'
import datacampScalableAgentsPdf from '../assets/certifications/certificate-9.pdf'

export interface Certification {
  id: string
  number: string
  title: string
  issuer: string
  issuedDate: string
  category: 'AI & Agentic Systems' | 'Machine Learning & Data' | 'Python Programming'
  credentialId?: string
  skills: string[]
  image?: string
  pdf?: string
  credUrl?: string
}

export const certificationsData: Certification[] = [
  /* ========================================================
     01. AI & AGENTIC SYSTEMS
  ======================================================== */
  {
    id: 'sliit-aiml-1',
    number: '01',
    title: 'AI/ML Engineer – Stage I',
    issuer: 'SLIIT',
    issuedDate: 'Sep 2026',
    category: 'AI & Agentic Systems',
    credentialId: 'iqxc4rx5ij',
    skills: [
      'AI/ML fundamentals',
      'Machine learning workflow',
      'Applied engineering foundations',
      'Model training & evaluation',
    ],
    image: sliitCertImg,
    credUrl: 'https://www.sliit.lk/',
  },
  {
    id: 'claude-code-action',
    number: '02',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    issuedDate: 'Sep 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'AI-assisted coding',
      'Managing context',
      'Custom commands',
      'Tool & MCP integration',
      'Automating development tasks',
    ],
    credUrl: 'https://www.anthropic.com/',
  },
  {
    id: 'claude-code-101',
    number: '03',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    issuedDate: 'Sep 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'Terminal AI coding agents',
      'Prompting for code tasks',
      'Explore-plan-code-commit workflow',
      'Agentic debugging',
    ],
    credUrl: 'https://www.anthropic.com/',
  },
  {
    id: 'llm-concepts',
    number: '04',
    title: 'Large Language Model (LLM) Concepts',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'LLM architecture basics',
      'Tokens & embeddings',
      'Prompts & sampling',
      'Model capabilities & limits',
    ],
    pdf: datacampLlmConceptsPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'llmops-concepts',
    number: '05',
    title: 'LLMOps Concepts',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'LLM deployment',
      'Monitoring & evaluation',
      'Production AI systems',
      'Prompt tracking & guardrails',
    ],
    pdf: datacampLlmOpsPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'intro-ai-agents',
    number: '06',
    title: 'Introduction to AI Agents',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'How agents work',
      'Planning & reasoning loops',
      'Tool use & function calling',
      'Agent design basics',
    ],
    pdf: datacampAiAgentsPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'langchain-apps',
    number: '07',
    title: 'Developing LLM Applications with LangChain',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'LangChain framework',
      'Prompt templates',
      'Chains & Runnables',
      'Building LLM apps',
      'Output parsers',
    ],
    pdf: datacampLangChainPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'rag-langchain',
    number: '08',
    title: 'Retrieval Augmented Generation (RAG) with LangChain',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'RAG pipelines',
      'Document loaders & chunking',
      'Text embeddings',
      'Vector stores',
      'Retrieval with LangChain',
    ],
    pdf: datacampRagLangChainPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'scalable-agentic-systems',
    number: '09',
    title: 'Building Scalable Agentic Systems',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'AI & Agentic Systems',
    skills: [
      'Agent architecture',
      'Multi-agent design patterns',
      'Tool orchestration',
      'Scaling & deploying agents',
    ],
    pdf: datacampScalableAgentsPdf,
    credUrl: 'https://www.datacamp.com/',
  },

  /* ========================================================
     02. MACHINE LEARNING & DATA
  ======================================================== */
  {
    id: 'kaggle-intro-ml',
    number: '10',
    title: 'Introduction to Machine Learning',
    issuer: 'Kaggle',
    issuedDate: 'Aug 2026',
    category: 'Machine Learning & Data',
    skills: [
      'Decision trees & Random Forests',
      'Model validation (MAE)',
      'Underfitting & overfitting',
      'Scikit-learn basics',
    ],
    credUrl: 'https://www.kaggle.com/learn',
  },
  {
    id: 'kaggle-intermediate-ml',
    number: '11',
    title: 'Intermediate Machine Learning',
    issuer: 'Kaggle',
    issuedDate: 'Aug 2026',
    category: 'Machine Learning & Data',
    skills: [
      'Missing-value handling',
      'Categorical encoding',
      'Scikit-learn pipelines',
      'Cross-validation',
      'Avoiding data leakage',
    ],
    image: kaggleMlImg,
    credUrl: 'https://www.kaggle.com/learn',
  },
  {
    id: 'kaggle-pandas',
    number: '12',
    title: 'Pandas Course',
    issuer: 'Kaggle',
    issuedDate: 'Aug 2026',
    category: 'Machine Learning & Data',
    skills: [
      'Pandas DataFrames & Series',
      'Indexing, selecting & assigning',
      'Grouping & sorting',
      'Data cleaning & merging',
    ],
    image: kagglePandasImg,
    credUrl: 'https://www.kaggle.com/learn',
  },
  {
    id: 'mongodb-atlas',
    number: '13',
    title: 'Getting Started with MongoDB Atlas',
    issuer: 'MongoDB',
    issuedDate: 'Aug 2026',
    category: 'Machine Learning & Data',
    credentialId: 'MDBhh5vab6rpa',
    skills: [
      'NoSQL databases',
      'MongoDB Atlas setup',
      'Documents & collections',
      'CRUD operations & basic queries',
    ],
    image: mongoCertImg,
    credUrl: 'https://www.mongodb.com/',
  },

  /* ========================================================
     03. PYTHON PROGRAMMING
  ======================================================== */
  {
    id: 'datacamp-intro-python',
    number: '14',
    title: 'Introduction to Python',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'Python Programming',
    skills: [
      'Python variables & data types',
      'Python lists & slicing',
      'Functions & methods',
      'Packages & NumPy arrays',
    ],
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'datacamp-intermediate-python',
    number: '15',
    title: 'Intermediate Python',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'Python Programming',
    skills: [
      'Matplotlib data visualization',
      'Dictionaries & Pandas basics',
      'Logic & control flow',
      'Loops & list comprehensions',
    ],
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'datacamp-building-apis',
    number: '16',
    title: 'Building APIs in Python',
    issuer: 'DataCamp',
    issuedDate: 'Jun 2026',
    category: 'Python Programming',
    skills: [
      'REST API design principles',
      'Endpoints & HTTP methods',
      'JSON serialization & request handling',
      'API authentication & validation',
    ],
    pdf: datacampBuildingApisPdf,
    credUrl: 'https://www.datacamp.com/',
  },
  {
    id: 'cisco-python-essentials',
    number: '17',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy & OpenEDG',
    issuedDate: 'Sep 2026',
    category: 'Python Programming',
    skills: [
      'Algorithmic thinking',
      'Analytical problem solving',
      'Control statements & loops',
      'Data collections & functions',
    ],
    image: ciscoPythonImg,
    pdf: ciscoPythonPdf,
    credUrl: 'https://www.netacad.com/',
  },
]
