    'use client';

    import { ReactNode, useRef, useLayoutEffect } from 'react';
    import gsap from 'gsap';
    import { ScrollTrigger } from 'gsap/ScrollTrigger';

    gsap.registerPlugin(ScrollTrigger);

    interface RevealProps {
    children: ReactNode;
    y?: number; // optional: geser seberapa jauh saat muncul
    delay?: number;
    }

    export default function Reveal({ children, y = 50, delay = 0 }: RevealProps) {
    const ref = useRef(null);

    useLayoutEffect(() => {
        const el = ref.current;
        gsap.fromTo(
        el,
        {
            opacity: 0,
            y: y,
        },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: delay,
            ease: 'power4.out',
            scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
            },
        }
        );
    }, [y, delay]);

    return <div ref={ref}>{children}</div>;
    }
