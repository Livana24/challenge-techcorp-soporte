import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CartProvider } from './Components/context/CartContext.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './Components/context/AuthContext.jsx'
import { SearchProvider } from './Components/context/SearchContext';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
     <CartProvider>
      <SearchProvider>
         <App />
      </SearchProvider>
     
      </CartProvider>
    </AuthProvider>
     
    
    </BrowserRouter>
  
  </StrictMode>,
)
