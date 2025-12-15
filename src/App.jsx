import React from 'react'
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Team from "./pages/Team";
import Testimonials from "./pages/Testimonials";
import Contact from "./pages/Contact";

import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home';
import ThemeProvider from './context/theme/ThemeProvider';
import MainLayout from './layout/MainLayout';
import AOSProvider from './provider/asoAnimation/AOSProvider';

const App = () => {
  return (
    <ThemeProvider> {/* ✅ Wrap all routes with ThemeProvider */}
      <AOSProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/' element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/team" element={<Team />} />
              <Route path="/testimonials" element={<Testimonials />} />
              <Route path="/contact-us" element={<Contact />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AOSProvider>
    </ThemeProvider>
  )
}

export default App
