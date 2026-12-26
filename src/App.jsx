import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext.jsx';
import UserLayout from './layouts/UserLayout';
import AboutMe from './pages/AboutMe';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import Project from './pages/Project';

function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <UserLayout>
          <section
            id="about"
            aria-labelledby="about-heading"
            className="min-h-[calc(100vh-6rem)] flex flex-col justify-center scroll-mt-24"
          >
            <AboutMe />
          </section>
          <section
            id="skills"
            aria-labelledby="skills-heading"
            className="py-10 md:py-14 scroll-mt-20"
          >
            <Skills />
          </section>
          <section
            id="projects"
            aria-labelledby="projects-heading"
            className="py-10 md:py-14 scroll-mt-20"
          >
            <Project />
          </section>
          <section
            id="contact"
            aria-labelledby="contact-heading"
            className="py-10 md:py-14 scroll-mt-20"
          >
            <Contact />
          </section>
        </UserLayout>
      </MotionConfig>
    </LanguageProvider>
  );
}

export default App;
