import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

export async function fetchSkills() {
  // Demo: map placeholder users to "skills"
  const response = await apiClient.get('/users')
  const technicalPool = [
    'Java',
    'Python',
    'Artificial Intelligence',
    'Machine Learning',
    'Cloud Computing',
    'Data Science',
    'Prompt Engineer',
    'SAP',
  ]
  const creativePool = ['Photography', 'Editing', 'Arts', 'Animation']

  return response.data.map((user) => ({
    id: user.id,
    name: user.name,
    role: user.company?.bs || 'Full‑stack developer',
    level: ['Beginner', 'Intermediate', 'Advanced'][user.id % 3],
    category: user.id % 2 === 0 ? 'Technical' : 'Creative',
    description: user.company?.catchPhrase,
    tags:
      user.id % 2 === 0
        ? [
            technicalPool[user.id % technicalPool.length],
            technicalPool[(user.id + 2) % technicalPool.length],
          ]
        : [
            creativePool[user.id % creativePool.length],
            creativePool[(user.id + 1) % creativePool.length],
          ],
  }))
}

