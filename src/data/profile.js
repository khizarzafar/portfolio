// All site content lives here. Edit this file to change what the page says.
import portrait from '../assets/portrait.webp';
// Fields marked TODO still need Khizar's real details.

export const person = {
  name: 'Khizar Hayyat Zafar',
  firstName: 'Khizar',
  role: 'AI and ML engineer',
  intro:
    'I clean messy data, train models that hold up, and ship them as apps people can actually use.',
  status: 'Open to freelance projects',
  // A 512px square crop of the photo, bundled so it gets a cache-safe file name.
  avatar: portrait,
  // Square region of the image to draw, in its pixels: [x, y, size].
  avatarCrop: [0, 0, 512],
};

export const links = [
  { label: 'Email', href: 'mailto:khizarzafar19@gmail.com', text: 'khizarzafar19@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/khizarzafar', text: 'github.com/khizarzafar' },
  { label: 'Hugging Face', href: 'https://huggingface.co/khizarzafar19', text: 'huggingface.co/khizarzafar19' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/khizar-hayyat-zafar-b46907286',
    text: 'in/khizar-hayyat-zafar',
  },
];

// Counted from public repositories on GitHub.
export const languages = [
  { name: 'Python and Jupyter', count: 8 },
  { name: 'C++', count: 4 },
  { name: 'C#', count: 1 },
];

export const services = [
  {
    id: 'clean',
    tab: 'Clean your data',
    title: 'From a messy spreadsheet to a dataset you can trust',
    body:
      'I find the gaps, duplicates and outliers, fix types and formats, and explore what the data is really saying. You get the cleaned dataset, the notebook that produced it, and charts with plain-language findings.',
    deliverables: ['Cleaned dataset (CSV or Parquet)', 'Reproducible Jupyter notebook', 'Charts and a short findings write-up'],
    tools: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    proof: [
      { name: 'Netflix data analysis', href: 'https://github.com/khizarzafar/netflix-data-analysis' },
      { name: 'Data cleaning', href: 'https://github.com/khizarzafar/Data-cleaning' },
    ],
  },
  {
    id: 'models',
    tab: 'Build a model',
    title: 'Predictions and classifications, with the numbers to back them',
    body:
      'I frame the problem, engineer features, train and compare models, and explain how well they work and where they fail. No black boxes: you see the evaluation, not just a score.',
    deliverables: ['Trained model file', 'Evaluation report with metrics', 'Retraining script'],
    tools: ['scikit-learn', 'TensorFlow', 'Keras', 'Pandas'],
    proof: [
      { name: 'Insurance cost predictor', href: 'https://github.com/khizarzafar/insurance-cost-predictor' },
      { name: 'MNIST neural network', href: 'https://github.com/khizarzafar/Training-Mnist-Dataset' },
      { name: 'Iris random forest', href: 'https://github.com/khizarzafar/Training-ML-Algo-on-Iris-Dataset' },
    ],
  },
  {
    id: 'rag',
    tab: 'Build an AI assistant',
    title: 'Assistants that answer from your own documents and videos',
    body:
      'I turn your PDFs, lecture recordings or knowledge base into searchable chunks, then connect them to a language model so answers come with the source they were drawn from.',
    deliverables: ['Ingestion pipeline for your content', 'Retrieval and answer service', 'Simple chat interface'],
    tools: ['Whisper', 'LangChain', 'Vector databases', 'OpenAI API', 'Hugging Face'],
    proof: [{ name: 'RAG teaching assistant', href: 'https://github.com/khizarzafar/RAG-Based-AI-Teaching-Assistant' }],
  },
  {
    id: 'ship',
    tab: 'Ship it as an app',
    title: 'A model in a notebook helps no one. I put it online.',
    body:
      'I wrap your model in an API, give it an interface people can use without reading code, package it in Docker and deploy it, so a link is all anyone needs.',
    deliverables: ['REST API with docs', 'Web interface', 'Docker image and live deployment'],
    tools: ['FastAPI', 'Streamlit', 'Docker', 'Hugging Face Spaces', 'Git'],
    proof: [
      { name: 'Insurance cost predictor, live', href: 'https://huggingface.co/spaces/khizarzafar19/insurance-cost-predictor' },
    ],
  },
];

export const work = [
  {
    id: 'insurance',
    kind: 'Machine learning web app',
    title: 'Insurance Cost Predictor',
    summary:
      'Estimates a person’s yearly medical insurance charges from age, BMI, children, smoking and region. A FastAPI backend serves the model, a Streamlit front end makes it usable, and the whole thing runs in Docker on Hugging Face Spaces.',
    facts: [
      ['Dataset', '1,338 records'],
      ['Model', 'Linear regression + StandardScaler'],
      ['Endpoint', 'POST /predict'],
    ],
    stack: ['scikit-learn', 'FastAPI', 'Streamlit', 'Docker'],
    links: [
      { label: 'Try the live app', href: 'https://huggingface.co/spaces/khizarzafar19/insurance-cost-predictor' },
      { label: 'Read the code', href: 'https://github.com/khizarzafar/insurance-cost-predictor' },
    ],
  },
  {
    id: 'rag',
    kind: 'Retrieval-augmented generation',
    title: 'RAG Teaching Assistant',
    summary:
      'Turns a playlist of Hindi lecture videos into something you can ask questions of. It downloads the videos, pulls the audio with ffmpeg, and uses Whisper to transcribe and translate it into timestamped English chunks ready for retrieval.',
    facts: [
      ['Input', 'YouTube lecture playlist'],
      ['Speech model', 'Whisper, Hindi → English'],
      ['Output', 'Timestamped text chunks'],
    ],
    stack: ['Python', 'Whisper', 'ffmpeg', 'pytube'],
    links: [{ label: 'Read the code', href: 'https://github.com/khizarzafar/RAG-Based-AI-Teaching-Assistant' }],
  },
  {
    id: 'mnist',
    kind: 'Deep learning',
    title: 'Handwritten digit recognition',
    summary:
      'A neural network trained in TensorFlow on the MNIST dataset: 28 × 28 grayscale digits in, one of ten classes out. My first model that learned its own features instead of using ones I picked.',
    facts: [
      ['Input', '28 × 28 grayscale images'],
      ['Classes', '10 digits'],
      ['Framework', 'TensorFlow / Keras'],
    ],
    stack: ['TensorFlow', 'Keras', 'NumPy'],
    links: [{ label: 'Read the code', href: 'https://github.com/khizarzafar/Training-Mnist-Dataset' }],
  },
];

export const moreWork = [
  {
    title: 'Netflix data analysis',
    note: 'Exploratory analysis of the Netflix catalogue with Pandas and NumPy.',
    href: 'https://github.com/khizarzafar/netflix-data-analysis',
  },
  {
    title: 'US presidents’ heights',
    note: 'Descriptive statistics and distribution plots with NumPy, Pandas and Seaborn.',
    href: 'https://github.com/khizarzafar/Presidents-height-prediction',
  },
  {
    title: 'Iris classifier',
    note: 'Random forest trained on the classic Iris dataset from OpenML.',
    href: 'https://github.com/khizarzafar/Training-ML-Algo-on-Iris-Dataset',
  },
  {
    title: 'Data cleaning',
    note: 'A notebook of cleaning techniques for real, untidy datasets.',
    href: 'https://github.com/khizarzafar/Data-cleaning',
  },
];

export const firstProjects = {
  note:
    'Before data, I learned to program by building management systems in C++ and C#: classes, file storage, menus and logins, written from scratch.',
  items: [
    { title: 'Student management system', lang: 'C++', href: 'https://github.com/khizarzafar/Student-Managment-Sysytem' },
    { title: 'Library management system', lang: 'C++', href: 'https://github.com/khizarzafar/Library-Managment-System' },
    { title: 'Library login system', lang: 'C++', href: 'https://github.com/khizarzafar/Library-Login-System' },
    { title: 'Gym management system', lang: 'C++', href: 'https://github.com/khizarzafar/Gym-Managment-System' },
    { title: 'Property management system', lang: 'C#', href: 'https://github.com/khizarzafar/Property-Managment-System' },
  ],
};

export const tools = [
  { group: 'Data', items: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter'] },
  { group: 'Modeling', items: ['scikit-learn', 'TensorFlow', 'Keras'] },
  { group: 'LLMs and retrieval', items: ['Whisper', 'LangChain', 'Vector databases', 'OpenAI API', 'Hugging Face'] },
  { group: 'Serving', items: ['FastAPI', 'Streamlit', 'Docker', 'Hugging Face Spaces', 'Git and GitHub'] },
  { group: 'Also fluent in', items: ['C++', 'C#'] },
];

export const timeline = [
  {
    year: '2023',
    title: 'First commit',
    body: 'Joined GitHub in September and started learning to program properly, one project at a time.',
  },
  {
    year: '2025',
    title: 'From programs to data',
    body: 'Built C++ and C# management systems, then moved into Python: exploratory analysis, statistics and my first trained models.',
  },
  {
    year: '2026',
    title: 'Models that leave the notebook',
    body: 'Deployed a full-stack ML app on Hugging Face Spaces and started building retrieval pipelines around speech and language models.',
  },
  {
    year: 'Next',
    title: 'Useful AI, for real people',
    body: 'Taking on freelance projects and looking for a team where I can build and ship AI products.',
  },
];
