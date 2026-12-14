import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Experience from "./components/Experience";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {/* About goes here */}
        <Skills />
        <Experience />
        {/* Next sections: Projects, Contact */}
      </main>
    </>
  );
}
