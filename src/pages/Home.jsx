import Hero from '../components/Hero'
import BookingPanel from '../components/BookingPanel'
import About from '../components/About'
import DomesticTours from '../components/DomesticTours'
import InternationalTours from '../components/InternationalTours'
import Destinations from '../components/Destinations'
import GroupDepartures from '../components/GroupDepartures'
import Services from '../components/Services'
import VisaServices from '../components/VisaServices'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'

export default function Home({ ready = true }) {
  return (<>
    <Hero ready={ready} /><BookingPanel /><About /><DomesticTours /><InternationalTours /><Destinations />
    <GroupDepartures /><Services /><VisaServices /><WhyChooseUs /><Testimonials />
  </>)
}
