import Hero from '../components/Hero'
import BookingPanel from '../components/BookingPanel'
import About from '../components/About'
import DomesticTours from '../components/DomesticTours'
import InternationalTours from '../components/InternationalTours'
import Destinations from '../components/Destinations'
import Services from '../components/Services'
import WhyChooseUs from '../components/WhyChooseUs'
import VisaServices from '../components/VisaServices'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (<>
    <Hero /><BookingPanel /><About /><DomesticTours /><InternationalTours /><Destinations />
    <Services /><WhyChooseUs /><VisaServices /><Testimonials />
  </>)
}
