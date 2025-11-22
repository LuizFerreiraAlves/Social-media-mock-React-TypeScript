import { Header } from './components/Header'
import { Post } from './components/Post'
import { Sidebar } from './components/Sidebar'

import styles from './App.module.css'
import './global.css'

// Mocking the response from back-end APIs
const posts = [
  {
    id: 1,
    author: {
      avatarUrl: 'https://github.com/LuizFerreiraAlves.png',
      name: 'Luiz Ferreira Alves',
      role: '.NET Developer'
    },
    content: [
      { type: 'paragraph', content: 'Hey, team!' },
      { type: 'paragraph', content: 'I have just posted a new project in my repo, please check it out.' },
      { type: 'link', content:'Luiz Ferreira Alves at Github' },
    ],
    publishedAt: new Date('2025-05-03 20:11:00'),
  },
  {
    id: 2,
    author: {
      avatarUrl: 'https://github.com/LuizFerreiraAlves.png',
      name: 'Marina Akuri',
      role: 'Radiologist'
    },
    content: [
      { type: 'paragraph', content: 'Hey, team!' },
      { type: 'paragraph', content: 'I have just posted a new project in my repo, please check it out.' },
      { type: 'link', content:'Luiz Ferreira Alves at Github' },
    ],
    publishedAt: new Date('2025-09-10 16:21:00'),
  },
];

export function App() {
  return (
    <div>
      <Header />
      
      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => {
            return (
              <Post
                key={post.id}
                author={post.author}
                content={post.content}
                publishedAt={post.publishedAt}
              />
            )
          })}
        </main>
      </div>
    </div>
  )
}