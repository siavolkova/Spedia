import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './proto/App'
import './styles.css'
import './proto/proto.css'

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
