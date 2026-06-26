import Navbar from "./components/Navbar";
import About from "./components/About";
import Themes from "./Components/Themes"
import Contact from "./Components/Contact"
import Footer from "./Components/Footer"
import HeroSlider from "./Components/HeroSlider"
import ScrollBar from "./Components/ScrollBar" 
function App() {
  return (
    <>
      
      <Navbar />
      <HeroSlider />
      <About />
      <Themes/>
      <Contact />
      <Footer />
      <ScrollBar />
    </>
  );
}

export default App;