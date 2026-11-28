import Nav from './components/Nav';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Approach from './components/Approach';
import Research from './components/Research';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Approach />
        <Research />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
