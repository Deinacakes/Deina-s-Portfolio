"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
export default function Projects() {
    const [activeCard, setActiveCard] = useState<string | null>(null);
    const [activeTopCard, setActiveTopCard] = useState<string | null>(null);


    return (
        <>

            {/* LEFT HERO */}
            <section

                className="relative lg:col-span-5 rounded-3xl overflow-hidden bg-black flex-1"
            >
                {/* BACKGROUND GRADIENT */}
                <div className="absolute inset-0 z-0"
                    style={{ background: "radial-gradient(circle at center, #2b2b2b 0%, #161616 35%, #080808 65%, #000000 100%)", }}
                />

                {/* VIGNETTE */}
                <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle,_transparent_45%,_rgba(0,0,0,0.75)_100%)]" />

                {/* RED AMBIENT GLOW */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full z-[2]"
                    style={{ background: "radial-gradient(circle, rgba(220,38,38,.15) 0%, rgba(220,38,38,.05) 40%, transparent 90%)", }}
                />
                {/* BACKGROUND dot */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute left-1/2 top-1/2 w-[615px] h-[615px] -translate-x-1/2 -translate-y-1/2 z-20 blur-xs"
                >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-200 shadow-[0_0_10px_rgba(239,68,68,1),0_0_30px_rgba(239,68,68,.8),0_0_60px_rgba(239,68,68,.5)]" />
                </motion.div>
                {/* DEINA GLOW */}
                <motion.div
                    animate={{ x: [0, 20, 0] }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-12 left-1/2 -translate-x-1/2 z-[1]
                pointer-events-none select-none
                font-black tracking-[-0.08em] leading-none
                text-[12rem] md:text-[12rem]
                blur-[3px] text-center"
                    style={{
                        color: "transparent",
                        WebkitTextStroke: "3px rgba(239,68,68,.12)",
                    }}
                >

                    PROJECTS

                </motion.div>
                {/* DEINA OUTLINE */}
                <motion.div
                    animate={{ x: [0, 20, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="
absolute
top-12
left-1/2
-translate-x-1/2
z-[2]
pointer-events-none
select-none
font-black
tracking-[-0.08em]
leading-none
text-[12rem] md:text-[12rem]
text-center
"
                    style={{
                        color: "transparent",
                        WebkitTextStroke: "1.5px rgba(239,68,68,.18)",
                        textShadow: `
                0 0 15px rgba(239, 68, 68, 0.01),
                0 0 30px rgba(239, 68, 68, 0.02)
            `,
                    }}
                >
                    PROJECTS


                </motion.div>

                {/* BACKGROUND ring */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full backdrop-blur-sm z-10"

                />

                <div
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full z-[1] blur-[50px]"
                    style={{
                        background: "radial-gradient(circle, rgba(255,255,255,.08) 0%, transparent 70%)",
                    }}
                />

                <div
                    className="absolute inset-0 z-0"
                    style={{
                        background: "radial-gradient(circle at center, rgba(255,255,255,.08) 0%, rgba(40,40,40,.25) 35%, rgba(0,0,0,1) 100%)",
                    }}
                />


                {/* PORTRAIT */}
                                {/* PORTRAIT */}
                <motion.img
                    src="./img/4.png"
                    alt="Deina"
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0 0 0 0)" }}
                    transition={{
                        duration: 1.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
        absolute
        bottom-0
        left-1/2
        -translate-x-1/2
        z-20
        h-[80%]
        sm:h-[72%]
        lg:h-full
        w-auto
        object-contain
    "
                />





                {/* AVAILABILITY */}
                <div className="absolute top-6 left-6 right-6 z-30 flex items-start justify-between">

                    {/* LOCATION */}
                    <div className="flex items-start gap-3">

                        <div className="mt-1">
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                className="text-zinc-400"
                            >
                                <path
                                    d="M12 22s7-5.686 7-13a7 7 0 1 0-14 0c0 7.314 7 13 7 13Z"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                                <circle
                                    cx="12"
                                    cy="9"
                                    r="2.5"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                />
                            </svg>
                        </div>

                        <div>
                            <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                Creative Developer
                            </p>

                            <p className="text-sm font-medium text-white">
                                Based in Manila, PH
                            </p>
                        </div>

                    </div>

                    {/* AVAILABILITY */}
                    <div className="text-right">

                        <div className="flex items-center justify-end gap-2">
                            <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />

                            <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                                Available
                            </span>
                        </div>

                        <p className="text-sm font-medium text-white mt-1">
                            For Freelance
                        </p>

                    </div>

                </div>

                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="absolute left-8 bottom-40 z-20 max-w-[500px]">
                    <p className="text-zinc-300 text-4xl font-light leading-none">Work that</p>

                    <h1 className="text-white font-bold leading-[0.9] tracking-[-0.06em] text-5xl md:text-7xl">
                        Tells a <span className="text-red-500">Story.</span>
                    </h1>

                    <p className="mt-5 text-zinc-400 text-base leading-relaxed max-w-[260px]">
                        A selection of projects were strategy,
                        <br />
                        creativity, and craftmanship come together
                        to create a meaningful impact.
                    </p>
                </motion.div>
                <div className="absolute bottom-6 left-6 right-6 z-30 flex items-start justify-between">


                    <div className="flex items-start gap-3">




                        <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                            Have a Project in mind?
                        </p>



                    </div>

                    {/* AVAILABILITY */}
                    <div className="text-right">

                        <div className="flex items-center justify-end gap-2">


                            <p className="text-[11px] uppercase tracking-[0.18em] text-red-500">
                                Let's Collaborate
                            </p>


                            <motion.div
                                whileHover={{
                                    rotate: -45,
                                    scale: 1.1,
                                }}
                                className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                            >
                                ↗
                            </motion.div>

                        </div>



                    </div>

                </div>

            </section>

            {/* RIGHT CONTENT */}
            <section className="lg:col-span-6 flex flex-col gap-4 min-h-[calc(100vh-120px)] h-[calc(100vh-32px)] overflow-y-auto scrollbar-hide">

                {/* HEADER */}
                <section className="relative">
                    <div className="absolute top-2 right-2 md:right-8">
                        <div className="relative w-8 h-8 md:w-16 md:h-16">
                            <div className="absolute top-0 right-0 w-full h-1.5 bg-black" />
                            <div className="absolute top-0 right-0 w-1.5 h-1/2 bg-black" />
                        </div>
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] leading-none font-black tracking-[-0.08em] text-black">
                        PROJECTS
                    </h1>

                    <p className="mt-2 text-base sm:text-lg md:text-xl lg:text-xl text-zinc-700">
                        Explore a selection of my recent work.s
                    </p>
                </section>

                {/* PROJECT FILTERS */}
                <section className="flex items-center justify-between gap-4 flex-wrap">

                    <div className="flex flex-wrap gap-3">

                        <button className="px-6 h-11 rounded-full bg-gradient-to-r from-[#7a0909] to-[#000000] text-white border border-red-500/40 shadow-[0_0_30px_rgba(239,68,68,.3)]">
                            All
                        </button>

                        <button className="px-6 h-11 rounded-full bg-gradient-to-b from-[#140404] to-black border border-red-500/20 text-zinc-300">
                            Branding
                        </button>

                        <button className="px-6 h-11 rounded-full bg-gradient-to-b from-[#140404] to-black border border-red-500/20 text-zinc-300">
                            Web Design
                        </button>

                        <button className="px-6 h-11 rounded-full bg-gradient-to-b from-[#140404] to-black border border-red-500/20 text-zinc-300">
                            UI/UX Design
                        </button>


                    </div>

                    <button className="px-6 h-11 rounded-xl bg-gradient-to-b from-[#140404] to-black border border-red-500/20 text-red-400 flex items-center gap-2">
                        Filter
                        <span>☰</span>
                    </button>

                </section>

                {/* PROJECTS */}
                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.08,
                                delayChildren: 0.3,
                            },
                        },
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >

                    {/* PROJECT 01 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        <img
                            src="/img/comclark.png"
                            alt=""
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,.15),transparent_60%)]" />



                        <motion.div
                            initial={{ height: 110 }}
                            whileHover={{ height: "100%" }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>
                        <p className="text-red-500 text-xs sm:text-sm">
                            01
                        </p>

                        <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                            COMCLARK WEBSITE
                        </h3>

                        <p className="text-xs sm:text-sm lg:text-base text-zinc-400">
                            Brand Identity, UI/UX, Web Development
                        </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileHover={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.35,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-7">
                                        Corporate website designed and developed to modernize
                                        ComClark's online presence with responsive layouts,
                                        intuitive navigation, and an improved user experience.
                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            React
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            Tailwind
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            PostgreSQL
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            JavaScript
                                        </span>

                                    </div>



                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 02 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        <img
                            src="/img/wavex.png"
                            alt=""
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />



                        <motion.div
                            initial={{ height: 110 }}
                            whileHover={{ height: "100%" }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                02
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                WAVEX (STARLINKL)
                                            </h3>

                                            <p className=" text-zinc-400">
                                                Web Design, Development, Motion
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    whileHover={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.35,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-7">
                                        Landing page and service platform created for WaveX
                                        Starlink featuring a clean UI, responsive design,
                                        and interactive customer experience.
                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            React
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            Next.js
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            Tailwind
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-sm">
                                            PostgreSQL
                                        </span>

                                    </div>


                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 03 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        <img
                            src="/img/careers.png"
                            alt=""
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />



                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* TOP */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                03
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                CAREERS WEBSITE
                                            </h3>

                                            <p className=" text-zinc-400">
                                                Brand Identity, UI/UX, Web Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* CONTENT THAT APPEARS */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8">
                                        Modern recruitment platform focused on usability,
                                        accessibility and responsive design.
                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            React
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Tailwind
                                        </span>
                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            PostgreSQL
                                        </span>
                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            JavaScript
                                        </span>

                                    </div>



                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 04 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        {/* RED GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.15),transparent_70%)] z-[1]" />

                        {/* SLIDER */}
                        <motion.div
                            initial={{ y: "0%" }}
                            whileHover={{ y: "-270px" }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0 z-20"
                        >

                            {/* ================= CONTENT ================= */}
                            <div className="h-[270px] bg-black/90 backdrop-blur-xl border-t border-red-500/20 p-6 flex flex-col justify-between">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                04
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                SITE VERIFICATION APP
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Mobile Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* DETAILS */}
                                <div className="space-y-5">

                                    <p className="text-zinc-300 leading-7">
                                        A mobile application designed to streamline site
                                        inspections and field verification through real-time
                                        data capture, GPS validation, image documentation,
                                        and digital reporting.
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-[-20]">

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            React Native
                                        </span>

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            UI / UX
                                        </span>

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Figma
                                        </span>

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Oracle
                                        </span>

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            REST API
                                        </span>

                                    </div>

                                </div>

                            </div>


                            <div className="relative h-[270px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#160202] to-[#8b0c0c]">

                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.18),transparent_70%)]" />

                                <motion.img
                                    src="/img/vsite.png"
                                    alt=""
                                    initial={{
                                        scale: 0.85,
                                        opacity: 0.8,
                                    }}
                                    whileHover={{
                                        scale: 1,
                                        opacity: 1,
                                    }}
                                    transition={{
                                        duration: 0.65,
                                    }}
                                    className="relative z-10 h-[300px] w-auto object-contain"
                                />

                                {/* Bottom Label */}
                                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20">

                                    <div>

                                        <p className="text-red-400 text-sm">
                                            Mobile Application
                                        </p>

                                        <h4 className="mt-1 text-white text-xl font-semibold">
                                            Site Verification
                                        </h4>

                                    </div>

                                    <button className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400">
                                        ↗
                                    </button>

                                </div>

                            </div>

                        </motion.div>

                    </motion.div>



                    {/* PROJECT 05 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >

                        {/* BACKGROUND GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,.25),transparent_55%)]" />

                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(239,68,68,.18),transparent_65%)]" />

                        <img
                            src="/img/e-services.png"
                            alt=""
                            className="relative z-10 w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

                        {/* INFO PANEL */}
                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-red-500/20 bg-gradient-to-b from-black/95 via-[#100101]/95 to-[#420707]/95 backdrop-blur-xl"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                05
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                BI E-SERVICES
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI / UX Design, Web Development, Brand Identity
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(239,68,68,.35)]"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8">
                                        Redesigned the Bureau of Immigration's online
                                        e-services platform with a modern user interface,
                                        streamlined application flow, and improved
                                        accessibility for a better digital experience.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-30]">

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI / UX
                                        </span>
                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Web Development
                                        </span>
                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Brand Identity
                                        </span>




                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>




                    {/* PROJECT 06 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >
                        {/* BACKGROUND GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,.25),transparent_55%)]" />

                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(239,68,68,.18),transparent_65%)]" />

                        <img
                            src="/img/portal.png"
                            alt=""
                            className="relative z-10 w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

                        {/* INFO PANEL */}
                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-red-500/20 bg-gradient-to-b from-black/95 via-[#100101]/95 to-[#420707]/95 backdrop-blur-xl"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                06
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                BI PORTAL
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI / UX Design, Web Developement, Enhancement, Brand Identity
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400 shadow-[0_0_15px_rgba(239,68,68,.35)]"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8">
                                        Redesigned the Bureau of Immigration's BIIS Portal
                                        platform with a modern user interface.

                                    </p>

                                    <div className="flex flex-wrap gap-3">

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI / UX
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Web Development
                                        </span>

                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>



                    {/* PROJECT 07 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >

                        {/* RED GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.15),transparent_70%)] z-[1]" />

                        {/* SLIDER */}
                        <motion.div
                            initial={{ y: "0%" }}
                            whileHover={{ y: "-270px" }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0 z-20"
                        >

                            {/* ================= CONTENT ================= */}
                            <div className="h-[270px] bg-black/90 backdrop-blur-xl border-t border-red-500/20 p-6 flex flex-col justify-between">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                07
                                            </p>

                                           <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                LUGGAGE MONITORING APP
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* DETAILS */}
                                <div className="space-y-5">

                                    <p className="text-zinc-300 leading-8">
                                        A clean and user-friendly app designed for monitoring
                                        and managing luggage records in real time, providing an intuitive
                                        dashboard for tracking and reporting.
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-[-20]">

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            UI/UX Design
                                        </span>
                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Prototyping
                                        </span>


                                    </div>

                                </div>

                            </div>


                            <div className="relative h-[270px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#160202] to-[#8b0c0c]">

                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.18),transparent_70%)]" />

                                <img
                                    src="/img/luggage.png"
                                    alt=""

                                    className="relative z-10 h-[350px] mt-4 w-auto object-contain"
                                />


                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 08 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        <img
                            src="/img/vsat.png"
                            alt="ComClark Admin Website"
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                08
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                VSAT MONITORING SITE
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX, Web Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        A real-time network monitoring dashboard that visualizes VSAT site connectivity, performance metrics, and geographic data through an intuitive interface designed for efficient operational monitoring.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>
                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Web Development
                                        </span>


                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>


                    {/* PROJECT 09 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >

                        <img
                            src="/img/anne.png"
                            alt="ComClark Admin Website"
                            className="w-full mt-2 object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                09
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                Anne's Kitchen
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        Designed a modern e-bakery website designed to showcase handcrafted baked goods through a warm, inviting, and visually engaging experience.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>


                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 10 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >

                        <img
                            src="/img/wakitos.png"
                            alt="ComClark Admin Website"
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                10
                                            </p>

                                           <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                WAKITO'S PIZZA
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        Designed and developed a responsive restaurant website with a modern UI, interactive menu browsing, and an intuitive ordering experience tailored for pizza lovers.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>


                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>


                    {/* PROJECT 11 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >

                        <img
                            src="/img/admin.png"
                            alt="ComClark Admin Website"
                            className="w-full h-[270px] object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                11
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                COMCLARK ADMIN WEBSITE
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Web Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        A centralized administrative dashboard for
                                        HR to manage application status, update new positions, motitor applicant details,
                                        generate reports, and streamline daily operational
                                        workflows through an intuitive interface.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            WEB DEVELOPMENT
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            TAILWIND
                                        </span>

                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>

                    {/* PROJECT 12 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        {/* RED GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.15),transparent_70%)] z-[1]" />

                        {/* SLIDER */}
                        <motion.div
                            initial={{ y: "0%" }}
                            whileHover={{ y: "-270px" }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0 z-20"
                        >

                            {/* ================= CONTENT ================= */}
                            <div className="h-[270px] bg-black/90 backdrop-blur-xl border-t border-red-500/20 p-6 flex flex-col justify-between">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                12
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                PRESIDENTIAL ACTION CENTER SYSTEM
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Prototyping
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* DETAILS */}
                                <div className="space-y-5">

                                    <p className="text-zinc-300 leading-8 text-sm">
                                        A comprehensive healthcare management platform designed to serve Filipino people with efficiency, transparency, and care.
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-[-20]">

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            UI/UX Design
                                        </span>
                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Partial Web Development
                                        </span>

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Prototyping
                                        </span>


                                    </div>

                                </div>

                            </div>


                            <div className="relative h-[270px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#160202] to-[#8b0c0c]">

                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.18),transparent_70%)]" />

                                <img
                                    src="/img/pace.png"
                                    alt=""

                                    className="relative z-10 h-[350px] mt-4 w-auto object-contain"
                                />


                            </div>

                        </motion.div>

                    </motion.div>



                    {/* PROJECT 13 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >


                        <div className="flex h-[300px] w-full items-center justify-center">

                            <img
                                src="/img/dict.png"
                                alt="ComClark Admin Website"
                                className="h-auto max-h-full object-contain group-hover:scale-110 duration-700"
                            />

                        </div>


                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                13
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                DICT FREE WIFI PORTAL
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Web Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        Designed and developed a landing page for the DICT FREE WIFI FOR ALL portal, where users can freely conect to the internet just by sgrereing to the terms and condition.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            WEB DEVELOPMENT
                                        </span>



                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>


                    {/* PROJECT 14 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >


                        <div className="flex h-[300px] w-full items-center justify-center">

                            <img
                                src="/img/eservicesapp.png"
                                alt="ComClark Admin Website"
                                className="h-auto max-h-full object-contain group-hover:scale-110 duration-700"
                            />

                        </div>


                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                14
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                BI MOBILE APPLICATION
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Brand Identity, Prototype
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        Designed and developed a landing page for the DICT FREE WIFI FOR ALL portal, where users can freely conect to the internet just by sgrereing to the terms and condition.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            UI/UX
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Brand Identity
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Prototype
                                        </span>





                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>


                    {/* PROJECT 15*/}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-black drop-shadow-2xl"
                    >

                        {/* RED GLOW */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.15),transparent_70%)] z-[1]" />

                        {/* SLIDER */}
                        <motion.div
                            initial={{ y: "0%" }}
                            whileHover={{ y: "-270px" }}
                            transition={{
                                duration: 0.65,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute inset-0 z-20"
                        >

                            {/* ================= CONTENT ================= */}
                            <div className="h-[270px] bg-black/90 backdrop-blur-xl border-t border-red-500/20 p-6 flex flex-col justify-between">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                15
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                                TROPICAL GET AWAY AD WEBSITE
                                            </h3>

                                            <p className="text-zinc-400">
                                                UI/UX Design, Frontend Development
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* DETAILS */}
                                <div className="space-y-5">

                                    <p className="text-zinc-300 leading-8 text-sm">
                                        A modern Tropical vacation website to promote a limited promo to Margaritaville Island exclusively for the existing customers, showcasting the resort and ammenities itself.
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-[-10]">

                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            UI/UX Design
                                        </span>
                                        <span className="px-3 py-2 rounded-full border border-red-500/20 bg-red-950/30 text-red-300 text-xs">
                                            Fontend Web Development
                                        </span>



                                    </div>

                                </div>

                            </div>


                            <div className="relative h-[270px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-[#160202] to-[#8b0c0c]">

                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,.18),transparent_70%)]" />

                                <img
                                    src="/img/tropical.png"
                                    alt=""

                                    className="relative z-10 h-[350px] mt-4 w-auto object-contain"
                                />


                            </div>

                        </motion.div>

                    </motion.div>



                    {/* PROJECT 16 */}
                    <motion.div
                        variants={{
                            hidden: {
                                opacity: 0,
                                y: 80,
                                scale: 0.92,
                                filter: "blur(12px)",
                            },
                            show: {
                                opacity: 1,
                                y: 0,
                                scale: 1,
                                filter: "blur(0px)",
                                transition: {
                                    duration: 0.7,
                                    ease: [0.22, 1, 0.36, 1],
                                },
                            },
                        }}
                        whileHover={{ y: -8 }}
                        className="group relative overflow-hidden rounded-[28px] border border-red-400 bg-linear-to-b from-black to-red-600 drop-shadow-2xl"
                    >


                        <div className="flex h-[300px] w-full items-center justify-center">

                            <img
                                src="/img/ecourt.png"
                                alt="ComClark Admin Website"
                                className="h-auto max-h-full object-contain group-hover:scale-110 duration-700"
                            />

                        </div>


                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                        <motion.div
                            initial={{
                                height: "110px",
                            }}
                            whileHover={{
                                height: "100%",
                            }}
                            transition={{
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="absolute bottom-0 left-0 right-0 overflow-hidden bg-black/90 backdrop-blur-xl border-t border-red-500/20"
                        >

                            <div className="flex h-full flex-col justify-between p-6">

                                {/* HEADER */}
                                <div>

                                    <div className="flex items-start justify-between">

                                        <div>

                                            <p className="text-red-500 text-sm">
                                                16
                                            </p>

                                            <h3 className="mt-2 text-xl sm:text-2xl md:text-xl lg:text-2xl font-semibold text-white">
                                               SUPREME COURT E-COURT
                                            </h3>

                                            <p className="text-zinc-400">
                                                Conceptualization, System Design
                                            </p>

                                        </div>

                                        <motion.div
                                            whileHover={{
                                                rotate: -45,
                                                scale: 1.1,
                                            }}
                                            className="w-11 h-11 rounded-full border border-red-500/30 bg-black/60 flex items-center justify-center text-red-400"
                                        >
                                            ↗
                                        </motion.div>

                                    </div>

                                </div>

                                {/* EXPANDED CONTENT */}
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 40,
                                    }}
                                    whileHover={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        delay: 0.15,
                                        duration: 0.4,
                                    }}
                                    className="space-y-6"
                                >

                                    <p className="text-zinc-300 leading-8 text-xs">
                                        Conceptualized, designed, and developed a system deployed in Davao City that contributed to the development of the Supreme Court's E-Court System, including system workflows, user interfaces, and functional modules.
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-[-10]">


                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            Conceptualization 
                                        </span>

                                        <span className="px-4 py-2 rounded-full border border-red-500/20 bg-red-950/40 text-red-300 text-sm">
                                            System Design
                                        </span>



                                    </div>

                                </motion.div>

                            </div>

                        </motion.div>

                    </motion.div>
                </motion.section>

                {/* CTA */}
                <section className="relative rounded-[32px] border border-red-500/20 bg-gradient-to-r from-[#4a0505] via-[#180202] to-black px-8 py-6">

                    <div
                        className="absolute left-10 bottom-4 w-24 h-24 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, rgba(239,68,68,.9) 1px, transparent 1px)",
                            backgroundSize: "10px 10px",
                        }}
                    />

                    <div className="relative z-10 flex items-center justify-between">

                        <div className="flex items-center gap-4">

                            <span className="text-red-500 text-3xl">
                                ✳
                            </span>

                            <p className="text-zinc-300">
                                Want to see more? Let's talk about your idea.
                            </p>

                        </div>

                        <button
                            className="px-8 py-3 gap-4 rounded-xl bg-gradient-to-r from-[#7a0909] to-[#000000] text-white border border-red-500/40 shadow-[0_0_30px_rgba(239,68,68,.3)]">
                            Get in Touch
                            <span>↗</span>
                        </button>

                    </div>

                </section>

            </section>
        </>
    );
}