
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ServicesAnimation.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        number: "01",
        title: "UI/UX Design",
        category: "DESIGN / USER EXPERIENCE",
        description:
            "We create intuitive and engaging experiences that help students discover and compare colleges with ease.",
        image:
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900",
        href: "/services/ui-ux-design",
    },
    {
        number: "02",
        title: "Brand + Strategy",
        category: "BRANDING / STRATEGY",
        description:
            "We build meaningful digital identities and strategies that make educational platforms stand apart.",
        image:
            "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=900",
        href: "/services/brand-strategy",
    },
    {
        number: "03",
        title: "Web Development",
        category: "DEVELOPMENT / TECHNOLOGY",
        description:
            "We develop responsive, scalable and high-performance digital platforms using modern web technologies.",
        image:
            "https://images.unsplash.com/photo-1562774053-701939374585?w=900",
        href: "/services/web-development",
    },
    {
        number: "04",
        title: "SEO & Marketing",
        category: "SEO / DIGITAL GROWTH",
        description:
            "We improve search visibility and connect students with the right colleges through effective organic growth.",
        image:
            "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=900",
        href: "/services/seo-marketing",
    },
];

const tickerText = "DO IT ONCE. DO IT RIGHT.";

export default function ServicesAnimation() {
    const sectionRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const stage = stageRef.current;

        if (!section || !stage) return;

        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray<HTMLElement>(
                ".service-animation-card"
            );

            const titles = gsap.utils.toArray<HTMLElement>(
                ".service-animation-title"
            );

            const mm = gsap.matchMedia();

            // DESKTOP ANIMATION
            mm.add("(min-width: 769px)", () => {
                const leftCards = cards.filter((_, index) => index % 2 === 0);
                const rightCards = cards.filter((_, index) => index % 2 !== 0);

                gsap.set(cards, {
                    y: "110vh",
                    opacity: 0,
                });

                gsap.set(titles, {
                    color: "#a1a1aa",
                });

                const timeline = gsap.timeline({
                    scrollTrigger: {
                        trigger: stage,
                        start: "top top",
                        end: "+=400%",
                        pin: true,
                        scrub: 1,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                    },
                });

                services.forEach((_, index) => {
                    const currentCard = cards[index];
                    const currentTitle = titles[index];

                    // Replace previous card on the same side
                    if (index >= 2) {
                        const previousCard = cards[index - 2];

                        timeline.to(
                            previousCard,
                            {
                                y: "-110vh",
                                opacity: 0,
                                duration: 0.8,
                                ease: "power2.in",
                            },
                            index
                        );
                    }

                    // Highlight current service title
                    if (index > 0) {
                        timeline.to(
                            titles[index - 1],
                            {
                                color: "#a1a1aa",
                                duration: 0.3,
                            },
                            index
                        );
                    }

                    timeline.to(
                        currentTitle,
                        {
                            color: "#f59e0b",
                            duration: 0.4,
                        },
                        index
                    );

                    // Reveal current card from bottom
                    timeline.to(
                        currentCard,
                        {
                            y: 0,
                            opacity: 1,
                            duration: 1,
                            ease: "power3.out",
                        },
                        index
                    );
                });

                return () => timeline.scrollTrigger?.kill();
            });

            // MOBILE ANIMATION
            mm.add("(max-width: 768px)", () => {
                gsap.set(cards, {
                    clearProps: "all",
                });

                gsap.from(cards, {
                    y: 45,
                    opacity: 0,
                    stagger: 0.15,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: stage,
                        start: "top 75%",
                    },
                });
            });

            return () => mm.revert();
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section className="services-animation-section" ref={sectionRef}>
            {/* CONTINUOUS MARQUEE */}
            <div className="service-animation-ticker">
                <div className="service-animation-ticker-track">
                    {[0, 1].map((group) => (
                        <div
                            className="service-ticker-group"
                            key={group}
                            aria-hidden={group === 1}
                        >
                            {Array.from({ length: 3 }).map((_, index) => (
                                <span key={index}>
                                    {tickerText}
                                    <span className="ticker-star">✳</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* PINNED SERVICES STAGE */}
            <div className="services-animation-stage" ref={stageRef}>
                <div className="services-animation-globe" />

                <div className="services-animation-inner">
                    {/* CENTER CONTENT */}
                    <div className="services-animation-heading">
                        <span className="services-animation-label">
                            [ SERVICES ]
                        </span>

                        <div className="services-animation-title-list">
                            {services.map((service) => (
                                <a
                                    href={service.href}
                                    key={service.number}
                                    className="service-animation-title"
                                >
                                    {service.title}
                                </a>
                            ))}
                        </div>

                        <p className="services-animation-description">
                            An award-winning digital platform built to help students
                            discover their future and find the right college.
                        </p>

                        <a
                            href="/services"
                            className="services-animation-button"
                        >
                            Explore All Services
                            <span>↗</span>
                        </a>
                    </div>

                    {/* ALTERNATING LEFT AND RIGHT CARDS */}
                    <div className="services-animation-cards">
                        {services.map((service, index) => (
                            <article
                                key={service.number}
                                className={`service-animation-card ${index % 2 === 0 ? "card-left" : "card-right"
                                    }`}
                            >
                                <a
                                    href={service.href}
                                    className="service-animation-card-link"
                                >
                                    <div className="service-animation-card-image">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            loading="lazy"
                                        />

                                        <span className="service-animation-card-category">
                                            {service.category}
                                        </span>
                                    </div>

                                    <div className="service-animation-card-content">
                                        <span className="service-card-number">
                                            {service.number}
                                        </span>

                                        <h3>{service.title}</h3>

                                        <p>{service.description}</p>

                                        <span className="service-card-arrow">↗</span>
                                    </div>
                                </a>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="services-animation-footer">
                    <span>SCROLL TO EXPLORE</span>
                    <span>01 — 04</span>
                </div>
            </div>
        </section>
    );
}
