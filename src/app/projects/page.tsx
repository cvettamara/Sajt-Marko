import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import ProjectArchive from '@/components/projects/ProjectArchive';
import Reveal from '@/components/ui/Reveal';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
    title: 'Interior Architecture Projects',
    description: 'Browse residential, workplace, and hospitality interior architecture projects.',
    path: '/projects',
});

export default function ProjectsPage() {
    return (
        <>
            <section className="page-intro">
                <div className="container-wide grid lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8">
                        
                        <Reveal delay={100}>
                            

<h1 className="mt-0 font-[family-name:var(--font-serif)] text-[clamp(4.25rem,8.2vw,7.5rem)] leading-[0.95] tracking-[-0.035em]">
    Projects
</h1>


                        </Reveal>
                    </div>
                    <Reveal delay={200} className="lg:col-span-3 lg:col-start-10">
                        <p className="text-sm leading-[1.8] text-[var(--color-taupe)]">
                            A changing archive of interiors, considered through space, material, and light.
                        </p>
                    </Reveal>
                </div>
            </section>

            <section className="pb-24 md:pb-40" aria-label="Project archive">
                <ProjectArchive projects={projects} />
            </section>
        </>
    );
}