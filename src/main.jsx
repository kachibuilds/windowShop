import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PublicHeader from './Components/PublicHeader'
import Landingpage from './Pages/Landingpage'
import HowItWorks from './Components/HowItWorks'
import Footer from './Components/Footer'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <PublicHeader /> */}
    <Landingpage />
    {/* <HowItWorks /> */}
    {/* <Footer /> */}
  </StrictMode>,
)
