// import Image from "next/image";
import NavBar from "./ui/Navbar";
import Home from "./ui/Home";
import About from "./ui/About";
import Experience from "./ui/Experience";
import Projects from "./ui/Projects";
import Contact from "./ui/Contact";
import Footer from "./ui/Footer";

// Thin grey line between sections, aligned with the page content width.
const SectionDivider = () => (
  <div aria-hidden="true" className="max-w-5xl mx-auto px-4">
    <hr className="border-t border-line" />
  </div>
);

const Sections = () => {
  return (
    <>
      <NavBar />
      <Home />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Experience />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      {/* Contact and footer share one screen height, so jumping to #contact
          (which lands 3.5rem below the top, under the fixed nav) shows both. */}
      <div className="min-h-[calc(100svh-3.5rem)] flex flex-col">
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default Sections;
