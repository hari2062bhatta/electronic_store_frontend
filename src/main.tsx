
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import CartPovider from './context/CartProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  <CartPovider>
    <App/>
  </CartPovider>
  </BrowserRouter>
)
