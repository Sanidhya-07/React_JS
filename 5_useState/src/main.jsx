import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Counter from './component/counter'
import Friends from './component/Friends'
import Movie from './component/movie'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    {/* <Counter /> */}
    {/* <Friends /> */}
    <Movie />

  </StrictMode>,
)
