import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectCaseStudy from '@/components/projects/ProjectCaseStudy';
import { getProjectBySlug, getProjectSlugs } from '@/data/projects';
import { generateProjectSchema } from '@/lib/structuredData';
import { createPageMetadata } from '@/lib/seo';

interface ProjectPageProps {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) return { title: 'Project not found' };

    return createPageMetadata({
        title: project.title,
        description: project.description,
        path: `/projects/${project.slug}`,
        type: 'article',
    });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);

    if (!project) notFound();

    const structuredData = generateProjectSchema(project);

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
            />
            <ProjectCaseStudy project={project} />
        </>
    );
}