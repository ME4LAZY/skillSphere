import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  posts: [
    {
      id: 'p1',
      authorId: 'seed-mallikarjun',
      authorName: 'Mallikarjun',
      title: 'Looking for Java Developer opportunities',
      bio: 'Strong fundamentals, building real projects, open to internships/full-time.',
      skills: ['Java', 'Machine Learning', 'Cloud Computing'],
      mediaUrl:
        'https://images.pexels.com/photos/2706379/pexels-photo-2706379.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 3,
      createdAt: Date.now() - 1000 * 60 * 60 * 2,
    },
    {
      id: 'p2',
      authorId: 'seed-mallikarjun',
      authorName: 'Mallikarjun',
      title: 'Python + Data Science portfolio ready',
      bio: 'I can build data pipelines and ML models. Happy to share GitHub projects.',
      skills: ['Python', 'Data Science', 'Artificial Intelligence'],
      mediaUrl:
        'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 5,
      createdAt: Date.now() - 1000 * 60 * 30,
    },
    {
      id: 'p3',
      authorId: 'seed-aarav',
      authorName: 'Aarav',
      title: 'Photography portfolio for travel & portraits',
      bio: 'Capturing stories through light and composition. Open for freelance shoots and brand work.',
      skills: ['Photography', 'Editing'],
      mediaUrl:
        'https://images.pexels.com/photos/5999794/pexels-photo-5999794.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 2,
      createdAt: Date.now() - 1000 * 60 * 20,
    },
    {
      id: 'p4',
      authorId: 'seed-sana',
      authorName: 'Sana',
      title: '2D animation reel for product explainers',
      bio: 'I create clean, engaging animations to explain complex products in a simple way.',
      skills: ['Animation', 'Arts'],
      mediaUrl:
        'https://images.pexels.com/photos/6898859/pexels-photo-6898859.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 1,
      createdAt: Date.now() - 1000 * 60 * 10,
    },
    {
      id: 'p5',
      authorId: 'seed-rahul',
      authorName: 'Rahul',
      title: 'Spring Boot microservices for fintech app',
      bio: 'Designed and implemented microservices with secure APIs and monitoring.',
      skills: ['Java', 'Cloud Computing'],
      mediaUrl:
        'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 4,
      createdAt: Date.now() - 1000 * 60 * 5,
    },
    {
      id: 'p6',
      authorId: 'seed-priya',
      authorName: 'Priya',
      title: 'Machine learning model for churn prediction',
      bio: 'Built an end-to-end ML pipeline with explainable predictions for business teams.',
      skills: ['Machine Learning', 'Data Science'],
      mediaUrl:
        'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 6,
      createdAt: Date.now() - 1000 * 60 * 3,
    },
    {
      id: 'p7',
      authorId: 'seed-neha',
      authorName: 'Neha',
      title: 'Product design shots for mobile app UI',
      bio: 'Created high-fidelity UI mockups and interaction flows for a finance app.',
      skills: ['Arts', 'Editing'],
      mediaUrl:
        'https://images.pexels.com/photos/1181465/pexels-photo-1181465.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 3,
      createdAt: Date.now() - 1000 * 60 * 2,
    },
    {
      id: 'p8',
      authorId: 'seed-vikram',
      authorName: 'Vikram',
      title: 'HR dashboard for tracking candidate pipeline',
      bio: 'Built a dashboard that shows candidate skills, interviews, and offers in real time.',
      skills: ['Hrs', 'Data Science'],
      mediaUrl:
        'https://images.pexels.com/photos/669612/pexels-photo-669612.jpeg',
      mediaType: 'image',
      likedByHr: false,
      likes: 2,
      createdAt: Date.now() - 1000 * 60,
    },
  ],
}

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    addPost: {
      reducer(state, action) {
        state.posts.unshift(action.payload)
      },
      prepare({
        authorId,
        authorName,
        authorPhotoUrl,
        title,
        bio,
        skills,
        mediaUrl,
        mediaType,
      }) {
        return {
          payload: {
            id: nanoid(),
            authorId: authorId || '',
            authorName,
            authorPhotoUrl: authorPhotoUrl || '',
            title,
            bio,
            skills,
            mediaUrl: mediaUrl || '',
            mediaType: mediaType || '',
            likedByHr: false,
            likes: 0,
            createdAt: Date.now(),
          },
        }
      },
    },
    toggleHrLike(state, action) {
      const post = state.posts.find((p) => p.id === action.payload)
      if (!post) return
      post.likedByHr = !post.likedByHr
      post.likes += post.likedByHr ? 1 : -1
      if (post.likes < 0) post.likes = 0
    },
  },
})

export const { addPost, toggleHrLike } = feedSlice.actions

export const selectFeedPosts = (state) => state.feed.posts

export default feedSlice.reducer

