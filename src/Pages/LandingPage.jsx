import React from 'react'
import HeroSection from '../Components/HeroSection'
import ServicesSection from '../Components/ServicesSection'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import GetInTouch from '../Components/GetInTouch'


const LandingPage = () => {
    return (
        <div>
            <Navbar />
            <HeroSection />
            <ServicesSection />
            <GetInTouch />
            <Footer />
        </div>
    )
}

export default LandingPage
