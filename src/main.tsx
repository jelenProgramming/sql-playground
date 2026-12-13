import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import '@fontsource/geist-sans/400.css' //self-hosted, so the look doesn't depend on whatever fonts the OS has
import '@fontsource/geist-sans/600.css'
import '@fontsource/geist-mono/400.css'
import '@fontsource/geist-mono/600.css'
import '@fontsource/instrument-serif/400-italic.css' //only used for the logo
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
