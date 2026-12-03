import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home, { AboutPage, HomePage, WorkPage } from './pages/Home'
import DigitalBusinessCardPage from './pages/DigitalBusinessCardPage'
import BusinessLayout from './components/business/BusinessLayout'
import BusinessHomePage from './pages/business/BusinessHomePage'
import BusinessServicesPage from './pages/business/BusinessServicesPage'
import BusinessWorkPage from './pages/business/BusinessWorkPage'
import BusinessAboutPage from './pages/business/BusinessAboutPage'
import BusinessContactPage from './pages/business/BusinessContactPage'
import NotFound from './pages/NotFound'
import { Toaster } from "@/components/ui/toaster";

function App() {
  return (
    <>
    <Toaster />
      <BrowserRouter>
        <Routes>
        <Route element={<Home />}>
          <Route index element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="work" element={<WorkPage />} />
          <Route path="projects" element={<WorkPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="about/:view" element={<AboutPage />} />
        </Route>
        <Route path="/business" element={<BusinessLayout />}>
          <Route index element={<BusinessHomePage />} />
          <Route path="services" element={<BusinessServicesPage />} />
          <Route path="work" element={<BusinessWorkPage />} />
          <Route path="about" element={<BusinessAboutPage />} />
          <Route path="contact" element={<BusinessContactPage />} />
          <Route path="*" element={<Navigate to="/business" replace />} />
        </Route>
        <Route path="/card" element={<DigitalBusinessCardPage />} />
        <Route path="*" element={<NotFound />}></Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
