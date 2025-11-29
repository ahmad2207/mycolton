import React from 'react'
import Footer from '../Components/Footer'
import Navbar from '../Components/Navbar'
import ServicesBanner from '../Components/ServicesBanner'
import Services from '../Components/Services'

const ServicesPage = () => {
  return (
    <div>
      <Navbar />
      <ServicesBanner />
      <Services />
      <Footer />
    </div>
  )
}

export default ServicesPage
