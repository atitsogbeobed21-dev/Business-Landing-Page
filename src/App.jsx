import Navbar from "./Components/NavBar";
import Hero from "./Components/Hero";
import Services from "./Components/Services";
import About from "./Components/About";
import Projects from "./Components/Projects";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  return (
    <div>
      <Navbar />

      <main> 
      <Hero />
      <Services />
      <About />
      <Projects />
        <Testimonials />
        <Contact />
      </main>

      <footer />
    </div>
  );
}

export default App;