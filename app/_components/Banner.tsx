'use client';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { GENERAL_INFO, HERO, HERO_STATS } from '@/lib/data';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import Image from 'next/image';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container h-[100svh] min-h-[530px] max-md:pb-10 flex justify-between items-center max-md:flex-col"
                ref={containerRef}
            >
                <div className="max-md:grow max-md:flex flex-col justify-center items-start max-w-[544px]">
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-6xl sm:text-[80px] font-anton">
                        <span className="text-primary">{HERO.titleLine1}</span>
                        <br /> <span className="ml-4">{HERO.titleLine2}</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-lg text-muted-foreground">
                        {HERO.intro}{' '}
                        <span className="font-medium text-foreground">
                            {HERO.name}
                        </span>
                        . {HERO.description}
                    </p>
                    <div className="mt-9 flex flex-wrap gap-4 banner-button slide-up-and-fade">
                        <Button
                            as="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={GENERAL_INFO.hireMeUrl}
                            variant="primary"
                        >
                            {HERO.ctaLabel}
                        </Button>
                        <Button
                            as="link"
                            href={GENERAL_INFO.cvUrl}
                            variant="secondary"
                            download
                        >
                            {GENERAL_INFO.cvLabel}
                        </Button>
                    </div>
                    <div className="mt-10 slide-up-and-fade">
                        <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full overflow-hidden border border-border">
                            <Image
                                src="/images/youssef.jpg"
                                alt="Youssef Bouzgarrou"
                                fill
                                sizes="(max-width: 640px) 160px, 192px"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </div>

                <div className="md:absolute bottom-[10%] right-[4%] flex md:flex-col gap-4 md:gap-8 text-center md:text-right">
                    {HERO_STATS.map((stat) => (
                        <div className="slide-up-and-fade" key={stat.label}>
                            <h5 className="text-3xl sm:text-4xl font-anton text-primary mb-1.5">
                                {stat.value}
                            </h5>
                            <p className="text-muted-foreground">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Banner;
