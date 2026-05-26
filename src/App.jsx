import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ParticlesBackground from "./components/ParticlesBackground";

import "./App.css";

function App() {

    return (

        <div className="app">

            

            <Navbar />

            <Hero />

            <About />

            <Skills />

            <Education />

            <Projects />
            
            <Services/>

            <Contact />

            <Footer />

        </div>

    )

}

export default App;