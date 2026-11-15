'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { mainNavigation } from '@/data/navigation';

/** Pages where the header overlaps a dark hero image */
const DARK_HERO_PAGES = new Set(['/', '/projects/']);

function hasDarkHero(pathname: string): boolean {
    if (DARK_HERO_PAGES.has(pathname)) return true;
    // Dynamic project pages have full-bleed hero images
    return pathname.startsWith('/projects/') && pathname !== '/projects';
}

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();
    const [prevPathname, setPrevPathname] = useState(pathname);
    const darkHero = hasDarkHero(pathname);

    // Close menu on route change
    if (pathname !== prevPathname) {
        setPrevPathname(pathname);
        setIsOpen(false);
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);


    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) setIsOpen(false);
        },
        [isOpen]
    );

    //  Determine text color
    const useLightText = darkHero && !isScrolled;

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                        ? 'bg-[var(--color-offwhite)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)]'
                        : 'bg-transparent'
                    }`}
                role="banner"
                onKeyDown={handleKeyDown}
            >
                <div className="container-wide flex items-center justify-between h-20 md:h-24">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="relative z-60 font-[family-name:var(--font-serif)] text-xl tracking-[0.04em] font-normal transition-colors duration-300"
                        style={{ color: useLightText ? 'var(--color-offwhite)' : 'var(--color-near-black)' }}
                        aria-label={`${siteConfig.name} — Home`}
                    >
                        {siteConfig.name}
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
                        {mainNavigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`nav-link text-[0.6875rem] font-medium uppercase tracking-[0.1em] transition-colors duration-300 ${pathname === item.href ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                                    }`}
                                aria-current={pathname === item.href ? 'page' : undefined}
                                style={{ color: useLightText ? 'var(--color-offwhite)' : 'var(--color-near-black)' }}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href="/contact#project-inquiry"
                            className="btn-primary text-[0.625rem] py-3 px-5"
                            style={
                                useLightText
                                    ? {
                                        backgroundColor: 'transparent',
                                        borderColor: 'rgba(245,240,235,0.3)',
                                        color: 'var(--color-offwhite)',
                                    }
                                    : {}
                            }
                        >
                            Start a Project
                            <ArrowUpRight size={12} />
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="relative z-60 lg:hidden p-2"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-expanded={isOpen}
                        aria-controls="mobile-navigation"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        style={{
                            color: isOpen
                                ? 'var(--color-offwhite)'
                                : useLightText
                                    ? 'var(--color-offwhite)'
                                    : 'var(--color-near-black)',
                        }}
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Overlay */}
            <div
                id="mobile-navigation"
                className={`fixed inset-0 z-50 bg-[var(--color-near-black)] lg:hidden transition-all duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                    }`}
                role="dialog"
                aria-modal="true"
                aria-label="Mobile navigation"
            >
                <nav className="flex flex-col justify-center items-start h-full container-wide" aria-label="Mobile navigation">
                    {mainNavigation.map((item, index) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl text-[var(--color-offwhite)] py-4 transition-opacity duration-300 hover:opacity-60"
                            style={{
                                opacity: isOpen ? 1 : 0,
                                transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                                transition: `opacity 0.5s ease ${index * 80}ms, transform 0.5s ease ${index * 80}ms`,
                            }}
                            onClick={() => setIsOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <div
                        className="mt-12 pt-8 border-t border-[rgba(245,240,235,0.1)]"
                        style={{
                            opacity: isOpen ? 1 : 0,
                            transition: `opacity 0.5s ease ${mainNavigation.length * 80}ms`,
                        }}
                    >
                        <Link
                            href="/contact#project-inquiry"
                            className="btn-outline-light text-[0.6875rem]"
                            onClick={() => setIsOpen(false)}
                        >
                            Start a Project
                            <ArrowUpRight size={12} />
                        </Link>
                    </div>
                </nav>
            </div>
        </>
    );
}
