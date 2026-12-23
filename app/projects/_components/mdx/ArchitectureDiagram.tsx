
import Image from 'next/image';

interface ArchitectureDiagramProps {
  src?: string;
  alt: string;
  caption?: string;
  children?: React.ReactNode;
  plain?: boolean;
}

export const ArchitectureDiagram = ({ src, alt, caption, children, plain = false }: ArchitectureDiagramProps) => {
  return (
    <figure className={`group relative my-12 overflow-hidden rounded-xl border border-border ${plain ? 'bg-surface' : 'bg-dark'}`}>
      {!plain && <div className="flex h-8 items-center gap-1.5 border-b border-border bg-surface px-4">
        <div className="h-2.5 w-2.5 rounded-full bg-accent/30"></div>
        <div className="h-2.5 w-2.5 rounded-full bg-accent/45"></div>
        <div className="h-2.5 w-2.5 rounded-full bg-accent/60"></div>
        <span className="ml-2 text-[10px] font-semibold uppercase leading-none tracking-wide text-muted">
          {alt}
        </span>
      </div>}
      <div className={`${plain ? 'p-4 md:p-6' : 'p-8 md:p-12'} flex min-h-[300px] items-center justify-center bg-light/[0.02]`}>
        {children ? (
          <div className="w-full">
            {children}
          </div>
        ) : src ? (
          <Image 
            src={src} 
            alt={alt} 
            width={1200}
            height={800}
            className="h-auto w-full rounded-lg transition-transform duration-200 group-hover:scale-[1.01]"
          />
        ) : null}
      </div>
      {caption && (
        <figcaption className={`border-t border-border bg-dark px-6 py-4 text-muted ${plain ? 'text-sm' : 'text-xs font-medium tracking-wide uppercase'}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
