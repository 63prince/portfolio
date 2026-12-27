import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Projects from "./Pages/Projects";
import Technologies from "./Pages/Technologies";

const MOBILE_QUERY = "(max-width: 767px)";

const PATH_TO_SECTION = {
  "/": "home",
  "/about": "about",
  "/technologies": "technologies",
  "/skills": "technologies",
  "/projects": "projects",
  "/contact": "contact",
};

function BackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  }, []);

  return (
    <div className="bg-video-wrapper" aria-hidden="true">
      <video
        ref={videoRef}
        className="bg-video-element"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source
          src={`${process.env.PUBLIC_URL}/bg-video.mp4`}
          type="video/mp4"
        />
      </video>
      <div className="bg-video-overlay" />
    </div>
  );
}

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(MOBILE_QUERY).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const handleChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return isMobile;
}

function AppContent() {
  const isMobile = useIsMobile();
  const location = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    function blockMediaAction(event) {
      if (
        event.target &&
        event.target.closest &&
        event.target.closest("img, video, .protected-media")
      ) {
        event.preventDefault();
      }
    }

    document.addEventListener("contextmenu", blockMediaAction);
    document.addEventListener("dragstart", blockMediaAction);

    return () => {
      document.removeEventListener("contextmenu", blockMediaAction);
      document.removeEventListener("dragstart", blockMediaAction);
    };
  }, []);

  useEffect(() => {
    if (!isMobile) {
      isFirstRender.current = false;
      return;
    }

    const sectionId = PATH_TO_SECTION[location.pathname];
    if (!sectionId) {
      isFirstRender.current = false;
      return;
    }

    if (isFirstRender.current && location.pathname === "/") {
      isFirstRender.current = false;
      return;
    }

    isFirstRender.current = false;
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [isMobile, location.pathname, location.key]);

  return (
    <>
      <BackgroundVideo />
      <div className="site-content-layer">
        <Header />
        {isMobile ? (
          <div className="mobile-stack-wrapper">
            <section id="home" className="mobile-stack-section">
              <Home />
            </section>
            <section id="about" className="mobile-stack-section">
              <About />
            </section>
            <section id="technologies" className="mobile-stack-section">
              <Technologies />
            </section>
            <section id="projects" className="mobile-stack-section">
              <Projects />
            </section>
            <section id="contact" className="mobile-stack-section">
              <Contact />
            </section>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/technologies" element={<Technologies />} />
            <Route path="/skills" element={<Technologies />} />
            <Route path="*" element={<Home />} />
          </Routes>
        )}
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
