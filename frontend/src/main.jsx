import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { useContext } from 'react'
import { createContext } from 'react'


export const usetoken=createContext()
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <usetoken.Provider value={localStorage.getItem("token")} >
  <App />
    </usetoken.Provider>
  
  </StrictMode>,
)
