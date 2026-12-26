import { useCallback, useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn, FiZoomOut } from 'react-icons/fi';
import { useLanguage } from '../hooks/useLanguage';

function ImageLightbox({ isOpen, images = [], initialIndex = 0, title = '', onClose }) {
    const { t } = useLanguage();
    const dialogRef = useRef(null);
    const dragRef = useRef(null);

    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [prevSync, setPrevSync] = useState({ isOpen, initialIndex });

    if (prevSync.isOpen !== isOpen || prevSync.initialIndex !== initialIndex) {
        setPrevSync({ isOpen, initialIndex });
        if (isOpen) {
            setCurrentIndex(initialIndex);
        }
        setScale(1);
        setOffset({ x: 0, y: 0 });
        setIsDragging(false);
    }

    const resetTransform = useCallback(() => {
        setScale(1);
        setOffset({ x: 0, y: 0 });
        setIsDragging(false);
        dragRef.current = null;
    }, []);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen) {
            if (!dialog.open) {
                dialog.showModal();
            }
        } else if (dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    const goPrev = useCallback(() => {
        if (images.length <= 1) return;
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
        resetTransform();
    }, [images.length, resetTransform]);

    const goNext = useCallback(() => {
        if (images.length <= 1) return;
        setCurrentIndex((prev) => (prev + 1) % images.length);
        resetTransform();
    }, [images.length, resetTransform]);

    useEffect(() => {
        if (!isOpen || images.length <= 1) return;

        const handleKeyDown = (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goPrev();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goNext();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, images.length, goPrev, goNext]);

    const updateScale = useCallback((nextScale) => {
        const clamped = Math.min(3, Math.max(1, nextScale));
        setScale(clamped);
        if (clamped === 1) {
            setOffset({ x: 0, y: 0 });
        }
    }, []);

    const handleZoomIn = (event) => {
        event.stopPropagation();
        updateScale(scale + 0.5);
    };

    const handleZoomOut = (event) => {
        event.stopPropagation();
        updateScale(scale - 0.5);
    };

    const handleZoomReset = (event) => {
        event.stopPropagation();
        resetTransform();
    };

    const handleWheel = (event) => {
        event.stopPropagation();
        const delta = event.deltaY < 0 ? 0.5 : -0.5;
        updateScale(scale + delta);
    };

    const handlePointerDown = (event) => {
        if (scale <= 1) return;
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
            startX: event.clientX,
            startY: event.clientY,
            origX: offset.x,
            origY: offset.y,
            moved: false,
        };
        setIsDragging(true);
    };

    const handlePointerMove = (event) => {
        if (!dragRef.current) return;
        const dx = event.clientX - dragRef.current.startX;
        const dy = event.clientY - dragRef.current.startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            dragRef.current.moved = true;
        }
        setOffset({
            x: dragRef.current.origX + dx,
            y: dragRef.current.origY + dy,
        });
    };

    const handlePointerUp = (event) => {
        if (!dragRef.current) return;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        setIsDragging(false);
        const wasMoved = dragRef.current.moved;
        dragRef.current = null;
        if (!wasMoved) {
            updateScale(1);
        }
    };

    const handleImageClick = (event) => {
        event.stopPropagation();
        if (scale === 1) {
            updateScale(2);
        }
    };

    const safeIndex = images.length > 0 ? currentIndex % images.length : 0;
    const currentSrc = images[safeIndex];

    return (
        <dialog
            ref={dialogRef}
            {...{ closedby: 'any' }}
            aria-label={`${t.lightbox.galleryPrefix} ${title}`}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            className="fixed inset-0 w-screen h-screen max-w-none max-h-none m-0 p-0 bg-transparent border-0 backdrop:bg-black/80 backdrop:backdrop-blur-md open:flex open:flex-col overflow-hidden"
        >
            <div
                onClick={onClose}
                className="w-full h-full flex flex-col justify-between p-4 sm:p-6 select-none"
            >
                {/* Row 1: Top Toolbar */}
                <div
                    onClick={(event) => event.stopPropagation()}
                    className="shrink-0 flex items-center justify-between gap-4 z-30"
                >
                    <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-900/80 border border-white/10 text-white backdrop-blur-md shadow-lg min-w-0">
                        {title && (
                            <span className="text-sm font-semibold truncate max-w-[40vw] sm:max-w-xs">
                                {title}
                            </span>
                        )}
                        {images.length > 1 && (
                            <span className="font-mono text-xs text-zinc-300 shrink-0">
                                {safeIndex + 1} / {images.length}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-zinc-900/80 border border-white/10 text-white backdrop-blur-md shadow-lg shrink-0">
                        <button
                            type="button"
                            onClick={handleZoomOut}
                            disabled={scale <= 1}
                            aria-label={t.lightbox.zoomOut}
                            className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            <FiZoomOut size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={handleZoomReset}
                            aria-label={t.lightbox.resetZoom}
                            className="px-2 py-1 rounded-full font-mono text-xs hover:bg-white/10 transition-colors min-w-12 text-center"
                        >
                            {Math.round(scale * 100)}%
                        </button>
                        <button
                            type="button"
                            onClick={handleZoomIn}
                            disabled={scale >= 3}
                            aria-label={t.lightbox.zoomIn}
                            className="p-1.5 rounded-full hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        >
                            <FiZoomIn size={18} />
                        </button>
                        <span className="w-px h-4 bg-white/15 mx-0.5" aria-hidden="true" />
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label={t.lightbox.close}
                            className="p-1.5 rounded-full hover:bg-white/15 transition-colors"
                        >
                            <FiX size={20} />
                        </button>
                    </div>
                </div>

                {/* Row 2: Center Stage */}
                <div className="flex-1 min-h-0 relative flex items-center justify-center overflow-hidden my-3">
                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    goPrev();
                                }}
                                aria-label={t.lightbox.prevImage}
                                className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 border border-white/10 text-white hover:bg-zinc-800 transition-colors backdrop-blur-md shadow-lg"
                            >
                                <FiChevronLeft size={24} />
                            </button>
                            <button
                                type="button"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    goNext();
                                }}
                                aria-label={t.lightbox.nextImage}
                                className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-zinc-900/80 border border-white/10 text-white hover:bg-zinc-800 transition-colors backdrop-blur-md shadow-lg"
                            >
                                <FiChevronRight size={24} />
                            </button>
                        </>
                    )}

                    <div className="h-full w-full flex items-center justify-center">
                        {currentSrc && (
                            <img
                                src={currentSrc}
                                alt={`${title} - captura ${safeIndex + 1} de ${images.length}`}
                                draggable={false}
                                onClick={handleImageClick}
                                onWheel={handleWheel}
                                onPointerDown={handlePointerDown}
                                onPointerMove={handlePointerMove}
                                onPointerUp={handlePointerUp}
                                onPointerCancel={handlePointerUp}
                                style={{
                                    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`,
                                    transition: isDragging ? 'none' : 'transform 200ms ease-out',
                                }}
                                className={`max-h-full max-w-full object-contain select-none rounded-xl shadow-2xl touch-none ${
                                    scale > 1
                                        ? isDragging
                                            ? 'cursor-grabbing'
                                            : 'cursor-grab'
                                        : 'cursor-zoom-in'
                                }`}
                            />
                        )}
                    </div>
                </div>

                {/* Row 3: Bottom Dots */}
                {images.length > 1 ? (
                    <div
                        onClick={(event) => event.stopPropagation()}
                        className="shrink-0 flex items-center justify-center gap-1.5 z-30 mx-auto px-3 py-1 rounded-full bg-zinc-900/80 border border-white/10 backdrop-blur-md shadow-lg max-w-[90vw] flex-wrap"
                    >
                        {images.map((src, idx) => (
                            <button
                                key={`${src}-${idx}`}
                                type="button"
                                onClick={() => {
                                    setCurrentIndex(idx);
                                    resetTransform();
                                }}
                                aria-label={`${t.lightbox.goToSlidePrefix} ${idx + 1} / ${images.length}`}
                                aria-current={idx === safeIndex ? 'true' : undefined}
                                className="min-w-6 min-h-6 flex items-center justify-center"
                            >
                                <span
                                    className={`h-2 rounded-full transition-all duration-300 ${
                                        idx === safeIndex
                                            ? 'w-5 bg-white'
                                            : 'w-2 bg-white/45 hover:bg-white/75'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>
                ) : (
                    <div className="shrink-0 h-6" aria-hidden="true" />
                )}
            </div>
        </dialog>
    );
}

export default ImageLightbox;
