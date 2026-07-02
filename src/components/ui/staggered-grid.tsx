'use client'
import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import imagesLoaded from 'imagesloaded'
import { cn } from '@/lib/utils'
import { FaGithub, FaFacebook, FaDiscord, FaLinkedin } from 'react-icons/fa'
import cityInAfternoon from '../../assets/City_in_afternoon.png'
import cutBackground from '../../assets/Cut_Background.png'

gsap.registerPlugin(ScrollTrigger)

export interface BentoItem {
    id: number | string
    title: string
    subtitle: string
    description: string
    icon: React.ReactNode
    content?: React.ReactNode
    image?: string
    href?: string
}

export interface StaggeredGridProps {
    images: string[]
    bentoItems: BentoItem[]
    centerText?: string
    credits?: {
        madeBy: { text: string; href: string }
        moreDemos: { text: string; href: string }
    }
    className?: string
    showFooter?: boolean
    scroller?: string | Element | Window | null
}

export function StaggeredGrid({
    images,
    bentoItems,
    centerText = "NMH",
    credits = {
        madeBy: { text: "© 2026 NMH", href: "#" },
        moreDemos: { text: "Curated in Saigon", href: "#" }
    },
    className,
    showFooter = false,
    scroller
}: StaggeredGridProps) {
    const [isLoaded, setIsLoaded] = useState(false)
    const gridFullRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)

    // Bento Grid State
    const [activeBento, setActiveBento] = useState<number>(0);

    const splitText = (text: string) => {
        return text.split('').map((char, i) => (
            <span key={i} className="char inline-block" style={{ willChange: 'transform' }}>{char === ' ' ? '\u00A0' : char}</span>
        ))
    }

    useEffect(() => {
        const handleLoad = () => {
            document.body.classList.remove('loading')
            setIsLoaded(true)
        }

        // Wait for background images to load
        imagesLoaded(document.querySelectorAll('.grid__item-img'), { background: true }, handleLoad)

        return () => {
            // Cleanup
        }
    }, [])

    useEffect(() => {
        if (!isLoaded) return

        // Animate Text Element (Load-time stagger reveal and scroll-linked parallax)
        if (textRef.current) {
            const chars = textRef.current.querySelectorAll('.char')
            
            // Stagger reveal on mount
            gsap.from(chars, {
                ease: 'power3.out',
                y: 100,
                opacity: 0,
                duration: 1.5,
                stagger: {
                    each: 0.06,
                    from: 'center'
                }
            })

            // Parallax shift behind the towers on scroll
            gsap.to(textRef.current, {
                yPercent: -35,
                ease: 'none',
                scrollTrigger: {
                    trigger: textRef.current,
                    scroller: scroller || undefined,
                    start: 'top center',
                    end: 'bottom top',
                    scrub: true,
                }
            })
        }

        // Animate Full Grid
        if (gridFullRef.current) {
            const gridFullItems = gridFullRef.current.querySelectorAll('.grid__item')
            const numColumns = getComputedStyle(gridFullRef.current).getPropertyValue('grid-template-columns').split(' ').length
            const middleColumnIndex = Math.floor(numColumns / 2)

            const columns: Element[][] = Array.from({ length: numColumns }, () => [])
            gridFullItems.forEach((item: any) => {
                const colAttr = item.getAttribute('data-col');
                // Use data-col if available, fallback to a safe index calculation
                const columnIndex = colAttr !== null ? parseInt(colAttr, 10) : 0;
                if (columns[columnIndex]) {
                    columns[columnIndex].push(item)
                }
            })

            columns.forEach((columnItems, columnIndex) => {
                const delayFactor = Math.abs(columnIndex - middleColumnIndex) * 0.2

                gsap.timeline({
                    scrollTrigger: {
                        trigger: gridFullRef.current,
                        scroller: scroller || undefined,
                        start: 'top bottom',
                        end: 'center center',
                        scrub: 1.5,
                    }
                })
                    .from(columnItems, {
                        yPercent: 450,
                        autoAlpha: 0,
                        delay: delayFactor,
                        ease: 'sine.out',
                    })
                    .from(columnItems.map(item => item.querySelector('.grid__item-img')), {
                        transformOrigin: '50% 0%',
                        ease: 'sine.out',
                    }, 0)
            })

            // Specific animation for Bento Container
            const bentoContainer = gridFullRef.current.querySelector('.bento-container')

            if (bentoContainer) {
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: gridFullRef.current,
                        scroller: scroller || undefined,
                        start: 'top top+=15%',
                        end: 'bottom center',
                        scrub: 1,
                        invalidateOnRefresh: true,
                    }
                })

                // Animate Bento Container to move down and scale
                tl.to(bentoContainer, {
                    y: window.innerHeight * 0.1, // Move down relative to grid
                    scale: 1.5, // Scale up the whole group
                    zIndex: 1000,
                    ease: 'power2.out', // Smooth easing
                    duration: 1,
                    force3D: true // Force hardware acceleration
                }, 0)
            }
        }
    }, [isLoaded])

    // Prepare grid items: fill up to the end of Row 3 (21 slots)
    const mixedGridItems: (string | 'BENTO_GROUP')[] = Array.from({ length: 21 }, (_, i) => images[i % images.length]);

    // Replace the slot where we want the bento group
    // Position at index 16 = Row 3 (middle row), spanning columns 3-5 (center)
    mixedGridItems[16] = 'BENTO_GROUP';

    const activeWidth = bentoItems.length === 4 ? "55%" : "60%";
    const inactiveWidth = bentoItems.length === 4 ? "15%" : "20%";

    return (
        <div
            className={cn("relative overflow-hidden w-full bg-canvas", className)}
            style={{
                '--grid-item-translate': '0px',
            } as React.CSSProperties}
        >
            <section className="relative w-full h-[100dvh] flex flex-col items-center justify-center bg-canvas overflow-hidden select-none">
                {/* Scroll hint badge */}
                <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white/5 text-white/70 border border-white/10 px-4 py-2 rounded-full text-xs font-mono tracking-widest flex items-center gap-2 backdrop-blur-md z-30">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-blue animate-pulse"></span>
                    Scroll down to animate
                </div>

                {/* Wallpaper background (Layer 1) */}
                <div className="absolute inset-0 z-0 select-none pointer-events-none">
                    <img 
                        src={cityInAfternoon} 
                        alt="City background" 
                        className="w-full h-full object-cover opacity-90" 
                    />
                    {/* Dark gradient fade at the bottom to transition smoothly to the grid section */}
                    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-canvas to-transparent" />
                </div>

                {/* NMH letters (Layer 2) */}
                <div ref={textRef} className="absolute text font-display uppercase flex content-center text-[clamp(6rem,24vw,20rem)] font-extrabold leading-[0.7] text-white z-10 select-none pointer-events-none top-[38%] -translate-y-1/2">
                    {splitText(centerText)}
                </div>

                {/* Foreground towers cutout (Layer 3) */}
                <div className="absolute inset-0 z-20 select-none pointer-events-none">
                    <img 
                        src={cutBackground} 
                        alt="City foreground cutout" 
                        className="w-full h-full object-cover" 
                    />
                </div>
            </section>

            <section className="grid place-items-center w-full relative">
                <div ref={gridFullRef} className={cn("grid--full relative w-full my-[5vh] h-auto aspect-[1.1] max-w-7xl p-4 grid gap-4 grid-cols-7 grid-rows-5 transition-opacity duration-300", !isLoaded && "opacity-0")} >
                    <div className="grid-overlay absolute inset-0 z-[15] pointer-events-none opacity-0 bg-white/80 dark:bg-black/80 rounded-lg transition-opacity duration-500" />
                    {mixedGridItems.map((item, i) => {
                        if (item === 'BENTO_GROUP') {
                            if (!bentoItems || bentoItems.length === 0) return null;

                            return (
                                <div key="bento-group" data-col={2} className="grid__item bento-container col-span-3 row-span-1 relative z-20 flex items-center justify-center gap-2 h-full w-full will-change-transform">
                                    {bentoItems.map((bentoItem, index) => {
                                        const isActive = activeBento === index;
                                        return (
                                            <a
                                                key={bentoItem.id}
                                                href={bentoItem.href || "#"}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={cn(
                                                    "relative cursor-pointer overflow-hidden rounded-2xl h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] block",
                                                    isActive
                                                        ? "bg-zinc-900/10 shadow-2xl"
                                                        : "bg-canvas hover:bg-surface-container-low"
                                                )}
                                                style={{ width: isActive ? activeWidth : inactiveWidth }}
                                                onMouseEnter={() => setActiveBento(index)}
                                                onClick={() => setActiveBento(index)}
                                            >
                                                {/* Border Overlay */}
                                                <div className={cn(
                                                    "absolute inset-0 rounded-2xl border z-50 pointer-events-none transition-colors duration-700",
                                                    isActive
                                                        ? "border-zinc-500/50"
                                                        : "border-zinc-800/50"
                                                )} />

                                                {/* Content Container */}
                                                <div className="relative z-10 w-full h-full flex flex-col p-0">
                                                    {/* Active State Content */}
                                                    <div className={cn(
                                                        "absolute inset-0 flex flex-col transition-all duration-500 ease-in-out",
                                                        isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                                                    )}>
                                                        {/* Image - Full Coverage */}
                                                        <div className="absolute inset-0 bg-zinc-900 overflow-hidden z-0">
                                                            {bentoItem.image && (
                                                                <>
                                                                    <img
                                                                        src={bentoItem.image}
                                                                        alt={bentoItem.title}
                                                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 opacity-80"
                                                                    />
                                                                    <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                                                                </>
                                                            )}
                                                        </div>

                                                        {/* Footer Row */}
                                                        <div className="absolute bottom-0 left-0 w-full h-16 flex items-center justify-between px-4 z-20">
                                                            <div className="flex flex-col relative z-10 text-left">
                                                                <h3 className="text-xs font-mono uppercase tracking-widest text-white/60 mb-0.5">{bentoItem.subtitle}</h3>
                                                                <h4 className="text-sm font-bold text-white leading-none tracking-tight">{bentoItem.title}</h4>
                                                            </div>
                                                            <div className="text-white/90 drop-shadow-md relative z-10">
                                                                {bentoItem.icon}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Inactive State - Icon + Title */}
                                                <div className={cn(
                                                    "absolute inset-0 flex flex-col items-center justify-center gap-2 transition-all duration-500",
                                                    isActive ? "opacity-0 scale-90 pointer-events-none" : "opacity-100 scale-100"
                                                )}>
                                                    <div className="text-white/50">
                                                        {bentoItem.icon}
                                                    </div>
                                                    <span className="text-[9px] font-mono font-medium text-zinc-500 uppercase tracking-wider">{bentoItem.title}</span>
                                                </div>
                                            </a>
                                        )
                                    })}
                                </div>
                            )
                        }

                        // Skip rendering for the slots that the group takes up (starts at 16, takes 17, 18)
                        if (i === 17 || i === 18) return null;

                        if (typeof item === 'string') {
                            const icons = [FaGithub, FaFacebook, FaDiscord, FaLinkedin];
                            const labels = ["Github", "Facebook", "Discord", "Linkedin"];
                            const idx = i % 4;
                            const Icon = icons[idx];
                            const label = labels[idx];

                            return (
                                <figure key={`img-${i}`} data-col={i % 7} className="grid__item m-0 relative z-10 [perspective:800px] will-change-[transform,opacity] group cursor-pointer">
                                    <div className="grid__item-img w-full h-full [backface-visibility:hidden] will-change-transform rounded-xl overflow-hidden shadow-sm border border-outline bg-surface-container-low flex items-center justify-center transition-all duration-500 ease-out group-hover:scale-105 group-hover:shadow-xl group-hover:border-transparent">

                                        {/* Gradient Overlay for Hover */}
                                        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

                                        {/* Content Container */}
                                        <div className="relative z-10 flex flex-col items-center justify-center gap-3">
                                            <Icon className="w-8 h-8 text-zinc-400 transition-all duration-300 group-hover:text-white group-hover:scale-110" />
                                            <div className="text-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-75">
                                                <span className="block text-[8px] font-mono font-medium text-white/80 uppercase tracking-wider mb-0.5">Link to</span>
                                                <span className="block text-xs font-bold text-white tracking-tight">{label}</span>
                                            </div>
                                        </div>
                                    </div>
                                </figure>
                            )
                        }
                        return null;
                    })}
                </div>
            </section >

            {showFooter && (
                <footer className="frame__footer w-full p-8 flex justify-between items-center relative z-50 text-ink uppercase font-medium text-xs tracking-wider">
                    <a href={credits.madeBy.href} className="hover:opacity-60 transition-opacity">{credits.madeBy.text}</a>
                    <a href={credits.moreDemos.href} className="hover:opacity-60 transition-opacity">{credits.moreDemos.text}</a>
                </footer>
            )}
        </div >
    )
}

export default StaggeredGrid
