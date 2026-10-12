'use client';
import SectionTitle from '@/components/SectionTitle';
import { PUBLICATIONS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ExternalLink } from 'lucide-react';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Publications = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.from('.publication-item', {
                y: 50,
                opacity: 0,
                stagger: 0.3,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
                },
            });
        },
        { scope: containerRef },
    );

    return (
        <section className="pb-section" id="publications">
            <div className="container" ref={containerRef}>
                <SectionTitle title="Publications" />

                <div className="grid gap-14">
                    {PUBLICATIONS.map((item) => (
                        <div
                            key={item.title}
                            className="publication-item max-w-[900px]"
                        >
                            <p className="text-xl text-muted-foreground">
                                {item.venue} · {item.year}
                            </p>
                            <p className="text-3xl md:text-5xl font-anton leading-none mt-3.5 mb-2.5">
                                {item.title}
                            </p>
                            <p className="text-lg">{item.authors}</p>
                            <p className="text-lg text-muted-foreground mt-2">
                                {item.summary}
                            </p>
                            <div className="mt-4 flex flex-wrap gap-4 items-center">
                                <span className="text-sm uppercase tracking-wide text-primary">
                                    {item.status}
                                </span>
                                {item.url && (
                                    <a
                                        href={item.url}
                                        target="_blank"
                                        rel="noreferrer noopener"
                                        className="inline-flex items-center gap-2 text-lg hover:text-primary transition-colors"
                                    >
                                        {item.urlLabel ?? 'Read more'}
                                        <ExternalLink size={18} />
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Publications;
