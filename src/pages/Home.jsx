import Hero from "../components/Hero"
import About from "../components/About"
import TrustedBy from "../components/TrustedBy"
import Steps from "../components/Steps"
import Features from "../components/FeaturesTemp"
import AuditEducation from "../components/AuditEducation"
import Why from "../components/Why"
import Testimonials from "../components/Testimonials"
import Cta from "../components/Cta"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar1"

function Home() {
    return (
        <>
            <Navbar />
            <div className="container" style={{ padding: '0 48px' }}>
                <Hero isLanding={true} />
                <TrustedBy />
                <About />

                <AuditEducation />
                <Steps />
                <Features />
                <Why />
                <Testimonials />
                <Cta />
                <Footer />
            </div>
        </>
    )
}

export default Home
