import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const rootElement = document.getElementById('root');

//check for DOM and null cases(Type Narrowing)
if (rootElement === null) {
    throw new Error("Root element is null");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
