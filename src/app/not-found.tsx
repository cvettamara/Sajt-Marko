import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Page Not Found',
};

export default function NotFound() {
    return (
        <section className="min-h-[70vh] flex items-center justify-center">
            <div className="container-wide text-center py-32">
                <span className="section-label block mb-6">404</span>
                <h1 className="font-[family-name:var(--font-serif)] text-[clamp(3rem,8vw,7rem)] leading-[0.85] mb-8">
                    Page not found.
                </h1>
                <p className="text-[var(--color-taupe)] text-base max-w-md mx-auto mb-10 leading-relaxed">
                    The page you are looking for does not exist or has been moved.
                </p>
                <Link href="/" className="editorial-link inline-flex items-center gap-3 text-xs uppercase tracking-[0.08em]">
                    Return home
                    <ArrowUpRight size={14} />
                </Link>
            </div>
        </section>
    );
}
