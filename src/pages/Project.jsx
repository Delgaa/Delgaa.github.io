import { useState, useEffect } from 'react';
import CardProject from '../components/CardProject';
import ImageLightbox from '../components/ImageLightbox';
import PageTransition from '../components/PageTransition';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLanguage } from '../hooks/useLanguage';

import tickmintStart from '../assets/projects/tickmint/Start Screen 2.webp';
import tickmintOnboarding from '../assets/projects/tickmint/Onboarding 2.webp';
import tickmintEvento1 from '../assets/projects/tickmint/Evento 1.webp';
import tickmintEvento2 from '../assets/projects/tickmint/Evento 2.webp';
import tickmintWallet from '../assets/projects/tickmint/Wallet.webp';
import tickmintMensajes from '../assets/projects/tickmint/Mensajes 1.webp';
import tickmintPerfil from '../assets/projects/tickmint/Perfil 1.webp';

import abuelita1 from '../assets/projects/la_abuelita/Screenshot_20261225-182405.webp';
import abuelita2 from '../assets/projects/la_abuelita/Screenshot_20261225-182421.webp';
import abuelita3 from '../assets/projects/la_abuelita/Screenshot_20261225-182507.webp';

import maximo1 from '../assets/projects/maximo_grado/Desktop - 1.webp';
import maximo2 from '../assets/projects/maximo_grado/Desktop - 2.webp';
import maximo3 from '../assets/projects/maximo_grado/Desktop - 3.webp';

function Project() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );

  const projects = [
    {
      id: 1,
      ...t.projects.items.tickmint,
      image: tickmintStart,
      images: [
        tickmintStart,
        tickmintOnboarding,
        tickmintEvento1,
        tickmintEvento2,
        tickmintWallet,
        tickmintMensajes,
        tickmintPerfil,
      ],
    },
    {
      id: 2,
      ...t.projects.items.laAbuelita,
      image: abuelita1,
      images: [abuelita1, abuelita2, abuelita3],
    },
    {
      id: 3,
      ...t.projects.items.maximoGrado,
      image: maximo1,
      images: [maximo1, maximo2, maximo3],
    },
  ];

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const getPosition = (index) => {
    const diff = (index - currentIndex + projects.length) % projects.length;
    if (diff === 0) return 'center';
    if (diff === projects.length - 1) return 'left';
    if (diff === 1) return 'right';
    return 'hidden';
  };

  const variants = {
    center: {
      x: 0,
      scale: 1,
      zIndex: 10,
      opacity: 1,
      display: "block"
    },
    left: {
      x: "-60%",
      scale: 0.8,
      zIndex: 5,
      opacity: 0.6,
      display: "block"
    },
    right: {
      x: "60%",
      scale: 0.8,
      zIndex: 5,
      opacity: 0.6,
      display: "block"
    },
    hidden: {
      x: 0,
      scale: 0.5,
      zIndex: 0,
      opacity: 0,
      display: "none"
    }
  };

  return (
    <PageTransition className="flex flex-col items-center justify-center py-2 px-4 overflow-hidden">
      <div className="text-center max-w-2xl mb-6 space-y-2">
        <h2 id="projects-heading" className="font-display text-4xl md:text-5xl font-bold tracking-tight pb-1.5 bg-clip-text text-transparent bg-linear-to-r from-blue-600 to-violet-600 dark:from-blue-400 dark:to-violet-400">
          {t.projects.heading}
        </h2>
        <p className="text-muted-foreground text-base">
          {t.projects.subtitle}
        </p>
      </div>

      <div className="relative w-full max-w-5xl flex items-center justify-center md:h-[460px]">
        
        {/* Contenedor del Carrusel 3D en escritorio / flujo normal en móvil */}
        {isDesktop ? (
          <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
            {projects.map((project, index) => {
              const position = getPosition(index);
              return (
                <motion.div
                  key={project.id}
                  variants={variants}
                  initial="hidden"
                  animate={position}
                  transition={{ duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
                  className={`absolute w-full max-w-4xl ${position !== 'center' ? 'cursor-pointer' : ''}`}
                  onClick={() => {
                    if (position === 'left') prevProject();
                    if (position === 'right') nextProject();
                  }}
                  style={{
                    pointerEvents: position === 'hidden' ? 'none' : 'auto'
                  }}
                >
                  <CardProject
                    {...project}
                    projectIndex={index + 1}
                    totalProjects={projects.length}
                    isActive={position === 'center'}
                    onOpenLightbox={(imgIdx) =>
                      setLightbox({
                        title: project.title,
                        images: project.images,
                        initialIndex: imgIdx,
                      })
                    }
                  />
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="relative w-full max-w-4xl">
            <CardProject
              key={projects[currentIndex].id}
              {...projects[currentIndex]}
              projectIndex={currentIndex + 1}
              totalProjects={projects.length}
              isActive={true}
              onOpenLightbox={(imgIdx) =>
                setLightbox({
                  title: projects[currentIndex].title,
                  images: projects[currentIndex].images,
                  initialIndex: imgIdx,
                })
              }
            />
          </div>
        )}
      </div>

      {/* Navegación y paginación */}
      <div className="flex items-center gap-4 mt-6">
        <button 
          type="button"
          onClick={prevProject}
          aria-label={t.projects.prevProject}
          className="p-3 rounded-full bg-background/80 border border-border text-foreground hover:bg-accent transition-colors"
        >
          <FiChevronLeft size={20} />
        </button>
        
        <div className="flex gap-1">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`${t.projects.goToProjectPrefix} ${idx + 1}: ${project.title}`}
              aria-current={idx === currentIndex ? 'true' : undefined}
              className="min-w-6 min-h-6 flex items-center justify-center"
            >
              <span
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? 'w-8 bg-blue-500' : 'w-2.5 bg-gray-500 hover:bg-gray-400'
                }`}
              />
            </button>
          ))}
        </div>

        <button 
          type="button"
          onClick={nextProject}
          aria-label={t.projects.nextProject}
          className="p-3 rounded-full bg-background/80 border border-border text-foreground hover:bg-accent transition-colors"
        >
          <FiChevronRight size={20} />
        </button>
      </div>

      <ImageLightbox
        isOpen={Boolean(lightbox)}
        title={lightbox?.title}
        images={lightbox?.images ?? []}
        initialIndex={lightbox?.initialIndex ?? 0}
        onClose={() => setLightbox(null)}
      />

    </PageTransition>
  );
}

export default Project;
