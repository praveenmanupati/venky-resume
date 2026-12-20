export type Project = {
  id: string
  title: string
  subtitle?: string
  impact?: string
  highlights: string[]
  tags: string[]
}

export type Role = {
  title: string
  period: string
}

export type Job = {
  company: string
  roles: Role[]
  project?: string
  highlights?: string[]
  projects?: Project[]
}

export type Patent = {
  title: string
  reference: string
  inventors: string
}

export type Education = {
  degree: string
  school: string
  period: string
}

const careerStart = new Date('2010-09-01')
const msPerYear = 365.25 * 24 * 60 * 60 * 1000
const yearsInSoftware = Math.floor((Date.now() - careerStart.getTime()) / msPerYear)

export const profile = {
  name: 'Venkatesh Kulkarni',
  title: 'ML Lead Engineer at Cigna',
  focus: ['Computer Vision', 'NLP', 'Generative AI', 'MLOps'],
  location: 'Bangalore, India',
  email: 'venki6270@gmail.com',
  phone: '+91-9845966801',
  linkedin: 'https://www.linkedin.com/in/venkatesh-kulkarni',
  resumePdf: '/Venkatesh_Kulkarni_Resume.pdf',
  summary:
    "I'm an ML Lead Engineer at Cigna, where I'm building a chatbot powered by retrieval-augmented generation (RAG). In more than ten years at Philips, I built computer vision, NLP and generative AI solutions, from LLM-based analysis of consumer complaints and a RAG chatbot on AWS Bedrock to real-time audio detection and sensor models, along with the MLOps pipelines behind them. Before Philips, I built enterprise software at Societe Generale and Siemens.",
  interests: [
    'Natural Language Processing',
    'Computer Vision',
    'Generative AI',
    'Large-scale optimization',
    'MLOps',
  ],
}

export const stats = [
  { value: `${yearsInSoftware}+`, label: 'years building software, starting in 2010' },
  { value: '$2M', label: 'added revenue from Smart Flash detection at no extra BOM cost' },
  { value: '80%', label: 'lower cost by removing the need for ground-truth labeling' },
  { value: '2', label: 'patents filed on MLOps and human activity monitoring' },
]

export const experience: Job[] = [
  {
    company: 'Cigna',
    roles: [{ title: 'ML Lead Engineer', period: '2026 – Present' }],
    highlights: ['Building a chatbot powered by retrieval-augmented generation (RAG).'],
  },
  {
    company: 'Philips',
    roles: [
      { title: 'AI Engineer II', period: 'Mar 2020 – Jun 2026' },
      { title: 'Software Technologist', period: 'Dec 2015 – Mar 2020' },
    ],
    projects: [
      {
        id: 'safety-detection',
        title: 'Safety detection from consumer complaints',
        highlights: [
          'Developed an AI solution using LLMs to accurately detect safety and non-safety cases in consumer complaints data.',
          'Leveraged RoBERTa Large to classify cases into safety and non-safety.',
          'Reduced the manual effort subject-matter experts (SMEs) spend reviewing complaints, enhancing customer experience and product improvement.',
        ],
        tags: ['LLMs', 'RoBERTa Large', 'Text classification'],
      },
      {
        id: 'imu-guidance',
        title: 'Semi-supervised learning for IMU-based guidance',
        subtitle: 'Reconstruction-augmented regression with selective masking',
        impact: '80% lower cost',
        highlights: [
          'Architected a two-stage semi-supervised learning pipeline: autoencoder pre-training on 500–1,000 unlabeled samples of IMU sensor data, then progressive fine-tuning of the pre-trained encoder on 100–200 labeled samples.',
          'Significantly reduced step-size prediction error with an optimized augmentation strategy.',
          'Improved model performance without the need for ground-truth labeling, reducing cost by 80%.',
        ],
        tags: ['Semi-supervised learning', 'Autoencoders', 'IMU sensors', 'Regression'],
      },
      {
        id: 'night-owl',
        title: 'Night Owl',
        subtitle: 'Philips Mother & Child Care',
        highlights: [
          'Implemented an auto-annotation, auto-identification and auto-correction (AAA) pipeline to annotate large visual datasets with limited resources.',
          'Designed and developed the MLOps pipeline for training and inference using DVC and MLflow.',
        ],
        tags: ['Computer Vision', 'Auto-annotation', 'MLOps', 'DVC', 'MLflow'],
      },
      {
        id: 'reddit-insights',
        title: 'AI-driven marketing insights from Reddit',
        highlights: [
          'Developed and deployed a RAG-based conversational AI bot that generates insights by analyzing Reddit posts and discussions about Philips products and competitors.',
          'Leveraged Claude on AWS Bedrock to summarize data retrieved from an AWS Knowledge Base into actionable marketing insights.',
          'The insights help the marketing team identify key customer pain points and product preferences, driving informed decisions on product development and enhancements.',
        ],
        tags: ['RAG', 'Conversational AI', 'AWS Bedrock', 'Claude'],
      },
      {
        id: 'textsense-ai',
        title: 'TextSense AI',
        subtitle: 'Insights from consumer care complaints',
        highlights: [
          'Developed a multi-tiered classification system using RoBERTa that categorizes consumer complaints at three levels of granularity, giving a detailed understanding of customer issues.',
          'Designed a dynamic SQL query generation module using Claude on AWS Bedrock that extracts targeted complaints based on user-defined filters such as region and date.',
          'Generated insights from the filtered complaints with Claude on AWS Bedrock, identifying key trends, surging complaint categories and frequently discussed topics to guide strategic decisions and customer experience improvements.',
        ],
        tags: ['RoBERTa', 'Text-to-SQL', 'AWS Bedrock', 'Claude'],
      },
      {
        id: 'smart-flash',
        title: 'Smart Flash detection',
        subtitle: 'Hair removal device',
        impact: '$2M added revenue',
        highlights: [
          'Developed an AI-based solution that detects the audio signature of flash emissions from a hair removal device in real time, helping users keep track of the number of flashes used in a treatment.',
          'Leveraged the MFCC technique to extract features from audio chunks.',
          "Integrated the algorithm into a mobile app, generating $2 million in additional revenue without increasing the product's bill of materials (BOM) cost.",
        ],
        tags: ['Audio AI', 'MFCC', 'Real-time detection', 'Mobile app'],
      },
    ],
  },
  {
    company: 'Societe Generale Global Solutions Centre',
    roles: [{ title: 'Senior Software Engineer', period: 'Dec 2014 – Dec 2015' }],
    project: 'X-One development',
    highlights: [
      "X-One is one of Societe Generale's largest Windows applications, covering assets such as interest rate swaps, credit swaps, foreign exchange and fixed income.",
      'Front-, middle- and back-office users book deals in X-One and manage them through a variety of extracts.',
      'Fixed defects caught during development, unit testing and regression testing.',
    ],
  },
  {
    company: 'Siemens Technology and Services Pvt. Ltd.',
    roles: [{ title: 'Senior Systems Engineer', period: 'Sep 2010 – Nov 2014' }],
    project: 'TASuite framework development',
    highlights: [
      'TASuite lets testers without development experience build test automation. Automation actions are exposed as ready-to-use macros; the tool saves the chosen actions as XML, and passing that XML to the tool triggers the automation.',
      'Created macros using internal libraries and C# .NET for test automation development.',
      'Designed the code using SOLID design principles.',
      'Handled DCRs and updated the macros as part of maintenance.',
    ],
  },
]

export const projects = experience.flatMap((job) => job.projects ?? [])

export const skills: Record<string, string[]> = {
  'AI & machine learning': [
    'Computer Vision',
    'NLP',
    'Generative AI',
    'LLMs',
    'RAG',
    'Machine Learning',
    'Deep Learning',
  ],
  'Frameworks & models': ['PyTorch', 'OpenCV', 'RoBERTa', 'Claude'],
  'Cloud & MLOps': ['AWS', 'AWS Bedrock', 'MLOps', 'DVC', 'MLflow'],
  'Software engineering': ['C#', '.NET', 'SOLID principles', 'Test automation'],
}

export const patents: Patent[] = [
  {
    title:
      'A system and method for auto-annotation, auto-validation and auto-correction of big data with MLOps 2.0',
    reference: '2024PF00285',
    inventors: 'Venkatesh Kulkarni et al.',
  },
  {
    title:
      'A system and method for robust human activity monitoring in (near) real-time with self-validation and self-correction',
    reference: '2024PF00286',
    inventors: 'Venkatesh Kulkarni et al.',
  },
]

export const education: Education[] = [
  {
    degree: 'PG Diploma in AI & Machine Learning',
    school: 'IIIT Bangalore',
    period: 'Sep 2020 – Nov 2021',
  },
  {
    degree: 'B.E. in Computer Science',
    school: 'Visvesvaraya Technological University',
    period: 'Aug 2006 – Aug 2010',
  },
]
