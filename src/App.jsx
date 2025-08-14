import Navbar from "./Components/Navbar"
import Home from "./Sections/Home"
import Service from './Sections/Service';
import Projects from './Sections/Projects';
import Pricing from './Sections/Pricing';
import Contact from './Sections/Contact';
import Blog from './Sections/Blog';
import Footer from "./Components/Footer";

function App() {
  

  return (
    <>
      <Navbar />
      <Home />
      <Service />
      <Projects />
      <Blog/>
      <Pricing />
      <Contact />
      <Footer/>
    </>
  )
}

export default App
