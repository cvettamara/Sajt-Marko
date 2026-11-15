interface SectionLabelProps {
    children: React.ReactNode;
    light?: boolean;
    className?: string;
}

export default function SectionLabel({ children, light = false, className = '' }: SectionLabelProps) {
    return (
        <span className={`section-label ${light ? 'section-label-light' : ''} ${className}`}>
            {children}
        </span>
    );
}
