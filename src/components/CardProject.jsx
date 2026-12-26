import { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useLanguage } from '../hooks/useLanguage';

function CardProject({
  images,
  image,
  title,
  description,
  technologies = [],
  projectIndex,
  totalProjects,
  isActive = true,
  onOpenLightbox,
}) {
  const { t } = useLanguage();
  // Asegurar que siempre trabajamos con un array de imágenes
  const imageList = images || (image ? [image] : []);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + imageList.length) % imageList.length);
  };

  const handleOpenLightbox = (e) => {
    if (!isActive || imageList.length === 0) return;
    e?.stopPropagation();
    onOpenLightbox?.(currentImageIndex);
  };

  return (
    <div className={`flex flex-col md:flex-row bg-card border border-border/70 rounded-2xl overflow-hidden shadow-xl hover:shadow-blue-500/10 transition-all duration-300 w-full md:h-[460px] ${!isActive ? 'pointer-events-none select-none' : ''}`}>
        <div
            className={`md:w-1/2 h-64 sm:h-72 md:h-full relative group overflow-hidden bg-zinc-950 shrink-0 ${
                isActive && imageList.length > 0 ? 'cursor-zoom-in' : ''
            }`}
            onClick={handleOpenLightbox}
        >
            {/* Image Container */}
            <div className="w-full h-full relative">
                {imageList.length > 0 ? (
                    <motion.img
                        key={`${imageList[currentImageIndex]}-${currentImageIndex}`}
                        src={imageList[currentImageIndex]}
                        alt={`${title} - ${currentImageIndex + 1}`}
                        width={800}
                        height={500}
                        loading="lazy"
                        initial={{ opacity: 0.35 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.25 }}
                        className='w-full h-full object-cover'
                    />
                ) : (
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center text-gray-500">
                        {t.projects.noImage}
                    </div>
                )}

                {/* Expand Lightbox Button */}
                {isActive && imageList.length > 0 && (
                    <button
                        type="button"
                        onClick={handleOpenLightbox}
                        aria-label={`${t.projects.expandImagePrefix} ${title}`}
                        className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-sm text-white opacity-80 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/80 z-20"
                    >
                        <FiMaximize2 size={16} aria-hidden="true" />
                    </button>
                )}

                {/* Navigation Arrows & Dots - Only show if active and more than 1 image */}
                {isActive && imageList.length > 1 && (
                    <>
                        <button 
                            type="button"
                            onClick={prevImage}
                            aria-label={t.projects.prevImage}
                            className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/80 z-20"
                        >
                            <FiChevronLeft size={18} />
                        </button>
                        <button 
                            type="button"
                            onClick={nextImage}
                            aria-label={t.projects.nextImage}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/80 z-20"
                        >
                            <FiChevronRight size={18} />
                        </button>
                        
                        {/* Bottom Gradient + Dots Indicators */}
                        <div className="absolute inset-x-0 bottom-0 pt-6 pb-2 bg-linear-to-t from-black/60 to-transparent flex items-center justify-center z-20 pointer-events-none">
                            <div className="flex flex-wrap justify-center max-w-[90%] gap-1 pointer-events-auto">
                                {imageList.map((imgSrc, idx) => (
                                    <button 
                                        key={`dot-${imgSrc}-${idx}`}
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setCurrentImageIndex(idx);
                                        }}
                                        aria-label={`${t.projects.goToImagePrefix} ${idx + 1}`}
                                        aria-current={idx === currentImageIndex ? 'true' : undefined}
                                        className="min-w-6 min-h-6 flex items-center justify-center"
                                    >
                                        <span
                                            className={`h-1.5 rounded-full transition-all ${
                                                idx === currentImageIndex ? 'bg-white w-3.5' : 'bg-white/50 w-1.5'
                                            }`}
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
        
        <div className='md:w-1/2 flex flex-col justify-center p-5 md:p-6 space-y-2.5 overflow-y-auto relative z-10'>
            {projectIndex && totalProjects && (
                <span className="font-mono text-xs font-semibold tracking-widest text-blue-700 dark:text-blue-400">
                    {String(projectIndex).padStart(2, '0')} / {String(totalProjects).padStart(2, '0')}
                </span>
            )}
            <h3 className='font-display text-2xl font-bold tracking-tight text-foreground'>{title}</h3>
            {description && (
                <p className='text-muted-foreground leading-relaxed text-sm'>
                    {description}
                </p>
            )}
            {technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                    {technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            )}
        </div>
    </div>
  );
}

export default CardProject;
