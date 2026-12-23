import type { Metadata } from 'next';
import PortfolioSubpage from '../_shared/PortfolioSubpage';
import { ArrowUpRight, Mail } from 'lucide-react';

function GithubMark() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.01 3.28 1.43.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.24-5.1 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
}

function LinkedinMark() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.9H4.96V9.34h2.97v9.56ZM6.45 8.04a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.45 10.86h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.62V9.34h2.85v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.56v5.24Z" /></svg>;
}

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Connect on LinkedIn, explore project source code on GitHub, or send an email.',
};

export default function ContactPage() {
  const links = [
    { label: 'GitHub', detail: 'Projects and source code', href: 'https://github.com/Nicola-Ibrahim', Icon: GithubMark },
    { label: 'LinkedIn', detail: 'Professional background and experience', href: 'https://linkedin.com/in/nicola-ibrahim/', Icon: LinkedinMark },
    { label: 'Email', detail: 'nicolaibrahim969@gmail.com', href: 'mailto:nicolaibrahim969@gmail.com', Icon: Mail },
  ];
  return <PortfolioSubpage planetId="contact">
    <section className="w-full py-10 pb-8 min-[701px]:py-16 min-[701px]:pb-12" aria-labelledby="contact-title">
      <h1 id="contact-title" className="max-w-[720px] text-page font-semibold leading-[1.1] tracking-tight text-light">Get in touch</h1>
      <p className="mt-4 max-w-[68ch] text-base leading-[1.65] text-body">Connect with me on LinkedIn, explore my work on GitHub, or reach out by email.</p>
      <div className="mt-8 grid max-w-[790px] border-t border-border/70 min-[701px]:mt-[42px]">{links.map(link => <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="group grid min-h-[72px] grid-cols-[22px_minmax(0,1fr)_24px] items-center gap-x-3 gap-y-0.5 border-b border-border/70 px-0.5 py-3.5 text-inherit no-underline transition-colors duration-200 hover:text-light focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-[3px] min-[701px]:min-h-[76px] min-[701px]:grid-cols-[24px_minmax(100px,140px)_minmax(0,1fr)_24px] min-[701px]:gap-4 min-[701px]:px-1">
        <link.Icon className="row-span-2 h-5 w-5 text-accent min-[701px]:row-span-1" aria-hidden="true" /><strong className="text-base font-semibold text-light">{link.label}</strong><span className="col-start-2 min-w-0 break-words text-sm leading-[1.55] text-body min-[701px]:col-auto">{link.detail}</span><ArrowUpRight className="col-start-3 row-span-2 h-[19px] w-[19px] text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-light min-[701px]:col-auto min-[701px]:row-span-1" aria-hidden="true" />
      </a>)}</div>
    </section>
  </PortfolioSubpage>;
}
