// Static demo data for skills so the Skills page
// and Categories sidebar always show data without
// relying on any external API.

const SKILLS = [
  // Technical
  {
    id: 1,
    name: 'Java Backend Development',
    role: 'Backend Developer',
    level: 'Advanced',
    category: 'Technical',
    description:
      'Building REST APIs, microservices and enterprise applications using Java and Spring Boot.',
    imageUrl: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
    tags: ['Java', 'Spring Boot', 'Cloud Computing'],
  },
  {
    id: 2,
    name: 'Python for Data Science',
    role: 'Data Scientist',
    level: 'Intermediate',
    category: 'Technical',
    description:
      'Using Python, NumPy, Pandas and Matplotlib to clean data and create insights.',
    imageUrl: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
    tags: ['Python', 'Data Science', 'Machine Learning'],
  },
  {
    id: 3,
    name: 'Machine Learning Engineer',
    role: 'ML Engineer',
    level: 'Advanced',
    category: 'Technical',
    description:
      'Designing, training and deploying ML models for real business problems.',
    imageUrl: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
    tags: ['Machine Learning', 'Artificial Intelligence', 'Python'],
  },
  {
    id: 4,
    name: 'Cloud Computing with AWS',
    role: 'Cloud Engineer',
    level: 'Intermediate',
    category: 'Technical',
    description:
      'Working with EC2, S3, Lambda and networking to deploy scalable systems.',
    imageUrl: 'https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg',
    tags: ['Cloud Computing', 'AWS', 'Java'],
  },
  {
    id: 5,
    name: 'Prompt Engineering for AI',
    role: 'Prompt Engineer',
    level: 'Intermediate',
    category: 'Technical',
    description:
      'Designing prompts and workflows to get high‑quality answers from large language models.',
    imageUrl: 'https://images.pexels.com/photos/669612/pexels-photo-669612.jpeg',
    tags: ['Prompt Engineer', 'Artificial Intelligence'],
  },
  {
    id: 6,
    name: 'SAP Functional Consultant',
    role: 'SAP Consultant',
    level: 'Beginner',
    category: 'Technical',
    description:
      'Understanding SAP modules and mapping business processes into the system.',
    imageUrl: 'https://images.pexels.com/photos/1181465/pexels-photo-1181465.jpeg',
    tags: ['SAP', 'Hrs'],
  },
  // Creative
  {
    id: 7,
    name: 'Photography & Editing',
    role: 'Photographer',
    level: 'Advanced',
    category: 'Creative',
    description:
      'Capturing and editing photos for products, portraits and travel stories.',
    imageUrl: 'https://images.pexels.com/photos/5999794/pexels-photo-5999794.jpeg',
    tags: ['Photography', 'Editing'],
  },
  {
    id: 8,
    name: 'Digital Arts & Illustration',
    role: 'Illustrator',
    level: 'Intermediate',
    category: 'Creative',
    description:
      'Creating digital illustrations, icons and marketing assets using design tools.',
    imageUrl: 'https://images.pexels.com/photos/6898859/pexels-photo-6898859.jpeg',
    tags: ['Arts', 'Animation'],
  },
  {
    id: 9,
    name: '2D Animation for Explainers',
    role: 'Animator',
    level: 'Intermediate',
    category: 'Creative',
    description:
      'Designing storyboard, assets and 2D animations for product explainer videos.',
    imageUrl: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
    tags: ['Animation', 'Editing'],
  },
]

export async function fetchSkills() {
  // Wrap static data in a Promise to keep the
  // same async shape used by Redux Toolkit.
  return SKILLS
}
