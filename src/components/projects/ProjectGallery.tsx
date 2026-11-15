'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectImage } from '@/types';

interface ProjectGalleryProps {
    images: ProjectImage[];
}

export default function ProjectGallery({ images }: ProjectGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    useEffect(() => {
        document.body.style.overflow = lightboxIndex === null ? '' : 'hidden';
        return () => {
            document.body.style.overflow = '';
        };
    }, [lightboxIndex]);

    function openLightbox(index: number) {
        setLightboxIndex(index);
    }

    function closeLightbox() {
        setLightboxIndex(null);
    }

    function navigate(direction: 'prev' | 'next') {
        if (lightboxIndex === null) return;
        if (direction === 'prev') {
            setLightboxIndex(lightboxIndex === 0 ? images.length - 1 : lightboxIndex - 1);
        } else {
            setLightboxIndex(lightboxIndex === images.length - 1 ? 0 : lightboxIndex + 1);
        }
    }

    return (
        <>
            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {images.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => openLightbox(index)}
                        className="img-zoom cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-taupe)]"
                        aria-label={`View image: ${image.alt}`}
                    >
                        <div className="relative aspect-[3/2] overflow-hidden">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </button>
                ))}
            </div>

            {/* Lightbox */}
            {lightboxIndex !== null && (
                <div
                    className="fixed inset-0 z-[100] bg-[rgba(15,13,11,0.95)] flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image lightbox"
                    onClick={closeLightbox}
                    onKeyDown={(e) => {
                        if (e.key === 'Escape') closeLightbox();
                        if (e.key === 'ArrowLeft') navigate('prev');
                        if (e.key === 'ArrowRight') navigate('next');
                    }}
                    tabIndex={0}
                >
                    {/* Close */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-6 right-6 text-[var(--color-offwhite)] hover:opacity-60 transition-opacity z-10"
                        aria-label="Close lightbox"
                    >
                        <X size={24} />
                    </button>

                    {/* Navigation */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate('prev');
                        }}
                        className="absolute left-6 text-[var(--color-offwhite)] hover:opacity-60 transition-opacity z-10"
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={32} />
                    </button>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate('next');
                        }}
                        className="absolute right-6 text-[var(--color-offwhite)] hover:opacity-60 transition-opacity z-10"
                        aria-label="Next image"
                    >
                        <ChevronRight size={32} />
                    </button>

                    {/* Image */}
                    <div
                        className="relative w-[90vw] h-[80vh] max-w-5xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={images[lightboxIndex].src}
                            alt={images[lightboxIndex].alt}
                            fill
                            className="object-contain"
                            sizes="90vw"
                            priority
                        />
                    </div>

                    {/* Counter */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[var(--color-warm-gray)] text-xs">
                        {lightboxIndex + 1} / {images.length}
                    </div>
                </div>
            )}
        </>
    );
}
