import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Principal from './Principal.jsx'
import Segunda from './Segunda.jsx'
import Tercera from './Tercera.jsx'
import Cuarta from './Cuarta.jsx'
import Quinta from './Quinta.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navidad from './Navidad.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navidad />} />
      <Route path="/Navidad" element={<Navidad />} />
      <Route path="/Principal" element={<Principal />} />
      <Route path="/Segunda" element={<Segunda />} />
      <Route path="/Tercera" element={<Tercera />} />
      <Route path="/Cuarta" element={<Cuarta />} />
      <Route path="/Quinta" element={<Quinta />} />
    </Routes>
  </BrowserRouter>
)
