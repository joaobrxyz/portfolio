import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { Suspense, lazy, useEffect } from "react";
import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";

// Everything below the first screen is split into its own chunk, so the hero
// renders before MUI, Supabase, EmailJS and SweetAlert are downloaded.
const Portofolio = lazy(() => import("./Pages/Portofolio"));
const ContactPage = lazy(() => import("./Pages/Contact"));
const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const NotFoundPage = lazy(() => import("./Pages/404"));

const Footer = () => (
  <footer>
    <center>
      <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6 text-center" />
      <span className="block text-sm pb-4 text-gray-500 text-center dark:text-gray-400">
        © {new Date().getFullYear()}{" "}
        <a href="#" className="hover:underline">
          joaobrxyz™
        </a>
        . Todos os direitos reservados.
      </span>
    </center>
  </footer>
);

// Reserves space while a lazy section loads, so anchors (#Portofolio, #Contact) don't jump.
const SectionFallback = () => <div className="min-h-screen" aria-hidden="true" />;

// Rendered after the lazy sections resolve: honors a link like /#Contact, which the
// browser could not scroll to on load because the section did not exist yet.
const ScrollToHash = () => {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return null;
};

const LandingPage = () => (
  <>
    <Navbar />
    <AnimatedBackground />
    <Home />
    <About />
    <Suspense fallback={<SectionFallback />}>
      <Portofolio />
      <ContactPage />
      <Footer />
      <ScrollToHash />
    </Suspense>
  </>
);

const ProjectPageLayout = () => (
  <Suspense fallback={<SectionFallback />}>
    <ProjectDetails />
    <Footer />
  </Suspense>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/project/:id" element={<ProjectPageLayout />} />
        <Route path="*" element={<Suspense fallback={null}><NotFoundPage /></Suspense>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
