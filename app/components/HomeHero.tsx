"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
export default function HomeHero() {
    const [activeCard, setActiveCard] = useState<string | null>(null);
    const [activeTopCard, setActiveTopCard] = useState<string | null>(null);

    return (
        <>

            {/* LEFT HERO */}
            <section
                className="
                relative
                rounded-3xl
                overflow-hidden
                bg-black
                min-h-[550px]
                lg:min-h-0
                lg:col-span-5
                w-full
            "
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
                    className="
    absolute
    top-16
    left-1/2
    -translate-x-1/2
    z-[1]
    pointer-events-none
    select-none
    font-black
    tracking-[-0.08em]
    leading-none
    text-[4rem]
    sm:text-[6rem]
    md:text-[8rem]
    lg:text-[12rem]
    blur-[3px]
    text-center
"
                    style={{
                        color: "transparent",
                        WebkitTextStroke: "3px rgba(239,68,68,.12)",
                    }}
                >
                    DEINA
                    <br />
                    SOPHIA
                    <br />

                </motion.div>
                {/* DEINA GLOW */}
                <motion.div
                    animate={{ x: [0, 20, 0] }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
        absolute
        top-10
        left-1/2
        -translate-x-1/2
        z-[1]
        pointer-events-none
        select-none
        font-black
        tracking-[-0.08em]
        leading-none
        text-[4rem]
        sm:text-[6rem]
        md:text-[8rem]
        lg:text-[12rem]
        blur-[3px]
        text-center
    "
                    style={{
                        color: "transparent",
                        WebkitTextStroke: "3px rgba(239,68,68,.12)",
                    }}
                >
                    DEINA
                    <br />
                    SOPHIA

                </motion.div>
                {/* DEINA OUTLINE */}
                {/* OUTLINE */}
                <motion.div
                    animate={{ x: [0, 20, 0] }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="
        absolute
        top-10
        left-1/2
        -translate-x-1/2
        z-[2]
        pointer-events-none
        select-none
        font-black
        tracking-[-0.08em]
        leading-none
        text-[4rem]
        sm:text-[6rem]
        md:text-[8rem]
        lg:text-[12rem]
        text-center
    "
                    style={{
                        color: "transparent",
                        WebkitTextStroke: "1.5px rgba(239,68,68,.18)",
                    }}
                >
                    DEINA
                    <br />
                    SOPHIA
                </motion.div>

                {/* BACKGROUND RING */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 40,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[320px]
        h-[320px]
        sm:w-[450px]
        sm:h-[450px]
        md:w-[550px]
        md:h-[550px]
        lg:w-[700px]
        lg:h-[700px]
        rounded-full
        backdrop-blur-xs
        z-2
    "
                />

                <div
                    className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-[220px]
        h-[220px]
        sm:w-[300px]
        sm:h-[300px]
        md:w-[380px]
        md:h-[380px]
        lg:w-[450px]
        lg:h-[450px]
        rounded-full
        z-[1]
        blur-[40px]
        lg:blur-[50px]
    "
                    style={{
                        background:
                            "radial-gradient(circle, rgba(255,255,255,.08) 0%, transparent 80%)",
                    }}
                />

                <div
                    className="absolute inset-0 z-0"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(255,255,255,.08) 0%, rgba(40,40,40,.25) 35%, rgba(0,0,0,1) 100%)",
                    }}
                />

                {/* Projects Completed */}
                <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                    className="
    absolute
    left-4
    top-[28%]
    sm:left-10
    lg:left-20
    z-[20]
    w-[110px]
    sm:w-[130px]
    lg:w-[140px]
    rounded-3xl
    p-4
    sm:p-5
    backdrop-blur-xl
    border
    border-white/10
    bg-white/[0.03]
"
                >
                    <div className="text-red-500 text-lg mb-3">⌂</div>

                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-white">
                        20+
                    </h3>

                    <p className="text-zinc-400 text-sm">
                        Projects
                        <br />
                        Completed
                    </p>
                </motion.div>

                {/* Happy Clients */}
                <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="
    absolute
    left-4
    bottom-20
    sm:left-6
    sm:bottom-24
    z-[5]
    w-[110px]
    sm:w-[130px]
    lg:w-[140px]
    rounded-3xl
    p-4
    sm:p-5
    backdrop-blur-xl
    border
    border-white/10
    bg-white/[0.03]
    z-10
"
                >
                    <div className="text-red-500 text-lg mb-3">⌘</div>

                    <h3 className="text-white text-4xl font-semibold">
                        98%
                    </h3>

                    <p className="text-zinc-400 text-sm">
                        Happy
                        <br />
                        Clients
                    </p>
                </motion.div>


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

                {/* Years of Exp */}
                <motion.div
                    animate={{
                        y: [0, -10, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                    }}
                    className="
    absolute
    right-4
    top-[55%]
    sm:right-6
    lg:right-10
    z-20
    w-[110px]
    sm:w-[130px]
    lg:w-[140px]
    rounded-3xl
    p-4
    sm:p-5
    backdrop-blur-xl
    border
    border-white/10
    bg-black/20
"
                >
                    <div className="text-red-500 text-lg mb-3">
                        ✦
                    </div>

                    <h3 className="text-white text-4xl font-semibold">
                        2+
                    </h3>

                    <p className="text-zinc-400 text-sm">
                        Years of
                        <br />
                        Experience
                    </p>
                </motion.div>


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

            </section>

            {/* RIGHT CONTENT */}
            <section className="lg:col-span-6 flex flex-col gap-4">

                {/* HEADER */}
                <section className="relative">
                    <div className="absolute top-2 right-2 md:right-8">
                        <div className="relative w-8 h-8 md:w-16 md:h-16">
                            <div className="absolute top-0 right-0 w-full h-1.5 bg-black" />
                            <div className="absolute top-0 right-0 w-1.5 h-1/2 bg-black" />
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-[7rem] leading-none font-black tracking-[-0.08em] text-black">
                        PORTFOLIO
                    </h1>

                    <p className="mt-2 text-sm sm:text-lg md:text-xl lg:text-xl text-zinc-700">
                        I bring ideas into meaningful digital experiences through thoughtful design and seamless execution.
                    </p>
                </section>

                {/* MIDDLE ROW */}
                <section
                    className="
        flex
        flex-col
        md:flex-row
        gap-4
        min-h-[250px]
        md:min-h-[320px]
        flex-1
    "
                >
                    {/* VIDEO */}

                    <motion.section
                        layout
                        onHoverStart={() => setActiveTopCard("featured")}
                        onHoverEnd={() => setActiveTopCard(null)}
                        initial={{ clipPath: "inset(0 100% 0 0)" }}
                        animate={{
                            flex: activeTopCard === "featured" ? 1.8 : activeTopCard ? 1.6 : 2,
                            clipPath: "inset(0 0% 0 0)",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -8 }}
                        className="
    relative
    overflow-hidden
    rounded-[28px]
    flex-1
    cursor-pointer
    min-h-[260px]
    sm:min-h-[320px]
    bg-black
"
                    >
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source
                                src="/img/DESIGNING%20DIGITAL%20EXPERIENCES.mp4"
                                type="video/mp4"
                            />
                        </video>

                        {/* DARK OVERLAY */}
                        <div className="absolute inset-0 bg-black/50" />

                        {/* GRADIENT OVERLAY */}
                        <div
                            className="absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(180deg, rgba(0,0,0,.1) 0%, rgba(0,0,0,.75) 100%)",
                            }}
                        />

                        {/* CONTENT */}
                        <div className="
    relative
    z-20
    h-full
    flex
    flex-col
    justify-between
    p-5
    sm:p-8
">


                            <motion.h2
                                animate={{
                                    scale: activeTopCard === "featured" ? 1.03 : 1,
                                }}
                                transition={{ duration: 0.4 }}
                                className="
    text-white
    text-3xl
    sm:text-4xl
    md:text-5xl
    font-semibold
    leading-[0.9]
    tracking-[-0.06em]
"
                            >
                                Featured
                                <br />
                                Reel
                            </motion.h2>

                            <div className="flex items-center justify-between">

                                <p className="text-white/80 text-sm">
                                    Watch My Work
                                </p>

                                <motion.div
                                    whileHover={{
                                        rotate: -45,
                                        scale: 1.08,
                                    }}
                                    className="w-12 h-12 rounded-full border border-white/30 backdrop-blur-md flex items-center justify-center text-white text-xl"
                                >
                                    ▶
                                </motion.div>

                            </div>

                        </div>

                        {/* VIGNETTE */}
                        <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                                background:
                                    "radial-gradient(circle, transparent 40%, rgba(0,0,0,.45) 100%)",
                            }}
                        />
                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage: `
                                    radial-gradient(circle, rgba(255, 255, 255, 0.6) 1px, transparent 1px)
                                `,
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                            }}
                        />
                    </motion.section>


                    {/* STATS */}
                    <motion.section
                        layout
                        onHoverStart={() => setActiveTopCard("stats")}
                        onHoverEnd={() => setActiveTopCard(null)}
                        initial={{ clipPath: "inset(100% 0 0 0)" }}
                        animate={{
                            flex: activeCard === "experience" ? 1.25 : activeCard ? 0.95 : 1,
                            clipPath: "inset(0 0 0 0)",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative overflow-hidden rounded-[32px] flex-1 cursor-pointer border border-red-500/30 bg-[#120404]"
                    >
                        {/* BIG RED GLOW */}
                        <div className="absolute inset-0">
                            <div className="absolute -top-20 -left-20 w-[350px] h-[350px] rounded-full bg-red-500/40 blur-[120px]" />

                            <div className="absolute bottom-[-40%] right-[-20%] w-[300px] h-[300px] rounded-full bg-red-700/40 blur-[100px]" />
                        </div>

                        {/* GLASS OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />

                        {/* ANGLED SHAPE */}
                        <div
                            className="
                            absolute
                            inset-0
                            opacity-20
                            bg-gradient-to-tr
                            from-transparent
                            via-white/[0.08]
                            to-transparent
                        "
                            style={{
                                clipPath:
                                    "polygon(40% 0%, 100% 0%, 100% 100%, 65% 100%)",
                            }}
                        />

                        {/* HUGE BACKGROUND TEXT */}
                        <div className="absolute bottom-[-20px] left-0 right-0 text-center pointer-events-none">
                            <span className="text-[110px] font-bold tracking-[-0.08em] text-red-500/[0.05]">
                                PROJECTS
                            </span>
                        </div>

                        <div className="relative z-10 h-full flex flex-col justify-between p-8">

                            {/* TOP */}
                            <div>
                                <p className="text-xs tracking-[0.2em] text-white/80 uppercase">
                                    Projects
                                </p>

                                <motion.h2
                                    animate={{
                                        scale: activeTopCard === "stats" ? 1.05 : 1,
                                    }}
                                    className="
                                        mt-3
                                        text-[88px]
                                        leading-none
                                        font-bold
                                        tracking-[-0.08em]
                                        bg-gradient-to-b
                                        from-[#ff5a5a]
                                        to-[#d80000]
                                        bg-clip-text
                                        text-transparent
                                    "
                                >
                                    20+
                                </motion.h2>

                                <p className="mt-2 text-white/70 text-xs">
                                    Completed Projects
                                </p>
                            </div>

                            {/* TAGS */}
                            <div className="flex flex-wrap gap-2 mt-2">
                                {[
                                    "Web Design",
                                    "Development",
                                    "Branding",
                                    "Motion Design",
                                ].map((tag) => (
                                    <span
                                        key={tag}
                                        className="
                                            px-3 py-1.5
                                            rounded-full
                                            border border-white/10
                                            bg-black/20
                                            text-xs
                                            text-white/80
                                            backdrop-blur-md
                                        "
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* FOOTER */}
                            <div className="flex items-center justify-between pt-4">
                                <span className="text-white/80 text-sm">
                                    View All Work
                                </span>

                                <motion.div
                                    whileHover={{
                                        scale: 1.1,
                                        x: 4,
                                    }}
                                    className="
                                        w-14 h-14
                                        rounded-full
                                        border border-white/15
                                        bg-black/20
                                        backdrop-blur-xl
                                        flex items-center justify-center
                                        text-white
                                    "
                                >
                                    →
                                </motion.div>
                            </div>
                        </div>

                        {/* DOT GRID */}
                        <div
                            className="absolute bottom-0 right-0 w-32 h-32 opacity-20"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                            }}
                        />
                    </motion.section>

                </section>

                {/* BOTTOM ROW */}
                <section
                    className="
        flex
        flex-col
        lg:flex-row
        gap-4
        flex-1
    "
                >

                    {/* CLIENTS */}
                    <motion.section
                        layout
                        onHoverStart={() => setActiveCard("clients")}
                        onHoverEnd={() => setActiveCard(null)}
                        initial={{ clipPath: "inset(0 0 0 100%)" }}
                        animate={{
                            flex: activeCard === "clients" ? 1.25 : activeCard ? 0.95 : 1,
                            clipPath: "inset(0 0 0 0)",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -6 }}
                        className="
                            relative
                            overflow-hidden
                            rounded-[32px]
                            border border-red-500/15
                            bg-gradient-to-br
                            from-[#181818]
                            via-[#090909]
                            to-[#250505]
                            p-8
                            flex-2
                            cursor-pointer
                        "
                    >

                        {/* RED GLOW */}
                        <motion.div
                            animate={{
                                scale: activeCard === "clients" ? 1.2 : 1,
                                opacity: activeCard === "clients" ? 1 : 0.8,
                            }}
                            transition={{ duration: 0.8 }}
                            className="
                                absolute
                                -top-20
                                right-[-80px]
                                w-[280px]
                                h-[280px]
                                rounded-full
                                bg-red-500/20
                                blur-[120px]
                            "
                        />

                        {/* SECOND GLOW */}
                        <div
                            className="
                                absolute
                                bottom-[-120px]
                                left-[-60px]
                                w-[220px]
                                h-[220px]
                                rounded-full
                                bg-red-700/15
                                blur-[100px]
                            "
                        />

                        {/* GLASS OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />

                        {/* DIAGONAL GLASS */}
                        <div
                            className="absolute inset-0"
                            style={{
                                clipPath:
                                    "polygon(55% 0%,100% 0%,100% 100%,75% 100%)",
                                background:
                                    "linear-gradient(135deg,transparent,rgba(255,255,255,.05),transparent)",
                            }}
                        />

                        {/* BACKGROUND WORD */}
                        <div
                            className="
                                absolute
                                bottom-[-30px]
                                left-0
                                text-[130px]
                                font-black
                                leading-none
                                tracking-[-0.08em]
                                text-white/[0.025]
                                pointer-events-none
                                select-none
                            "
                        >
                            TRUST
                        </div>

                        {/* CONTENT */}
                        <div className="relative z-10 h-full flex flex-col justify-between">

                            {/* HEADER */}
                            <div>
                                <p className="text-xs tracking-[0.18em] text-white/80 uppercase">
                                    Clients
                                </p>

                                <motion.h2
                                    animate={{
                                        y: activeCard === "clients" ? -4 : 0,
                                    }}
                                    transition={{ duration: 0.4 }}
                                    className="
                                        mt-3
                                        text-[84px]
                                        leading-none
                                        font-bold
                                        tracking-[-0.08em]
                                        text-white
                                    "
                                >
                                    98%
                                </motion.h2>

                                <p className="mt-2 text-white/70 text-sm">
                                    Happy Clients
                                </p>
                            </div>

                            {/* CLIENT BADGES */}
                            <div className="flex items-center">

                                <div className="flex -space-x-3">

                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#5d0909]" />

                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#8b0c0c]" />

                                    <div className="w-8 h-8 rounded-full border-2 border-black bg-[#c31212]" />

                                    <div
                                        className="
                                            w-8
                                            h-8
                                            rounded-full
                                            border-2
                                            border-black
                                            bg-red-500
                                            flex
                                            items-center
                                            justify-center
                                            text-xs
                                            font-medium
                                            text-white
                                        "
                                    >
                                        +12
                                    </div>

                                </div>

                            </div>

                            {/* FOOTER */}
                            <div className="flex">

                                <div>
                                    <div
                                        className="
                                            inline-block
                                            px-3
                                            py-2
                                            rounded-xl
                                            bg-white/[0.04]
                                            border
                                            border-white/[0.06]
                                            backdrop-blur-md
                                        "
                                    >
                                        <p className="text-white text-sm">
                                            Trusted Partnerships
                                        </p>

                                        <p className="text-white/40 text-xs mt-1">
                                            Startups • Businesses
                                        </p>
                                    </div>
                                </div>



                            </div>

                        </div>

                        {/* DOT GRID */}
                        <div
                            className="absolute bottom-0 right-0 w-28 h-28 opacity-20"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                            }}
                        />

                    </motion.section>


                    {/* About */}
                    <motion.section
                        layout
                        onHoverStart={() => setActiveCard("about")}
                        onHoverEnd={() => setActiveCard(null)}
                        initial={{ clipPath: "inset(100% 0 0 0)" }}
                        animate={{
                            flex: activeCard === "about" ? 1.25 : activeCard ? 0.95 : 1,
                            clipPath: "inset(0 0 0 0)",
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        whileHover={{ y: -6 }}
                        className="
                            relative
                            overflow-hidden
                            rounded-[32px]
                            border border-red-500/20
                            bg-gradient-to-b
                            from-[#5d0909]
                            via-[#340606]
                            to-black
                            p-6
                            flex-1
                            cursor-pointer
                        "
                    >

                        {/* Glow */}
                        <motion.div
                            animate={{
                                scale: activeCard === "about" ? 1.2 : 1,
                            }}
                            transition={{ duration: 0.8 }}
                            className="
                                absolute
                                -bottom-24
                                left-1/2
                                -translate-x-1/2
                                w-[320px]
                                h-[320px]
                                rounded-full
                                bg-red-500/20
                                blur-[120px]
                            "
                        />

                        {/* Glass */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />

                        {/* Background Word */}
                        <div
                            className="
                                absolute
                                top-4
                                right-4
                                text-[90px]
                                font-black
                                leading-none
                                tracking-[-0.08em]
                                text-white/[0.03]
                                pointer-events-none
                                select-none
                            "
                        >
                            ABOUT ME
                        </div>

                        <div className="relative z-10 h-full flex flex-col">

                            {/* Label */}
                            <p className="text-white/80 text-xs uppercase tracking-[0.18em]">
                                About Me
                            </p>

                            {/* Quote */}
                            <div className="mt-6">

                                <div className="text-red-500 text-4xl leading-none">
                                    ❝
                                </div>

                                <motion.h2

                                    animate={{
                                        y: activeCard === "about" ? -4 : 0,
                                    }}
                                    className="
                                        mt-2
                                        text-white
                                        text-sm
                                        leading-[1]
                                        font-semibold
                                        tracking-[-0.05em]
                                    "
                                >
                                    Designing

                                    products that
                                    <br />
                                    people remember.
                                </motion.h2>

                            </div>

                            {/* Images */}
                            <div className="mt-6 flex gap-2">

                                <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 bg-black/30">
                                    <img
                                        src="/img/comclark.png"
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-red-500">
                                    <img
                                        src="/img/wavex.png"
                                        alt=""
                                        className="w-full h-full object-fit"
                                    />
                                </div>

                                <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 bg-black/30">
                                    <img
                                        src="/img/e-services.png"
                                        alt=""
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                            </div>

                            {/* Footer */}
                            <div className="mt-auto pt-8 flex items-center justify-between">

                                <motion.div
                                    whileHover={{
                                        scale: 1.08,
                                        x: 4,
                                    }}
                                    className="
                                        w-12
                                        h-12
                                        rounded-full
                                        border
                                        border-white/15
                                        bg-black/20
                                        backdrop-blur-xl
                                        flex
                                        items-center
                                        justify-center
                                        text-white
                                    "
                                >
                                    →
                                </motion.div>

                                <span className="text-white/80 text-sm">
                                    My Story
                                </span>

                            </div>

                        </div>

                        {/* Dot Grid */}
                        <div
                            className="absolute bottom-0 right-0 w-28 h-28 opacity-20"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 20%, transparent 80%)",
                            }}
                        />
                    </motion.section>

                    {/* CONTACT */}
                    <motion.section
                        layout
                        onHoverStart={() => setActiveCard("contact")}
                        onHoverEnd={() => setActiveCard(null)}
                        initial={{ clipPath: "inset(100% 100% 0 0)" }}

                        transition={{
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        animate={{
                            flex: activeCard === "contact" ? 1.25 : activeCard ? 0.95 : 1,
                            clipPath: "inset(0 0 0 0)",
                        }}
                        whileHover={{ y: -6 }}
                        className="
                            relative
                            overflow-hidden
                            rounded-[32px]
                            border border-red-500/20
                            bg-gradient-to-br
                            from-[#180202]
                            via-black
                            to-black
                            p-6
                            flex-1
                            cursor-pointer
                        "
                    >

                        {/* RED GLOW */}
                        <motion.div
                            animate={{
                                scale: activeCard === "contact" ? 1.2 : 1,
                            }}
                            transition={{ duration: 0.8 }}
                            className="
                                absolute
                                bottom-[-120px]
                                right-[-80px]
                                w-[280px]
                                h-[280px]
                                rounded-full
                                bg-red-500/25
                                blur-[120px]
                            "
                        />

                        {/* TOP GLOW */}
                        <div
                            className="
                                absolute
                                top-[-60px]
                                left-[-60px]
                                w-[180px]
                                h-[180px]
                                rounded-full
                                bg-red-500/10
                                blur-[80px]
                            "
                        />

                        {/* GLASS */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent" />

                        {/* FACET */}
                        <div
                            className="absolute inset-0"
                            style={{
                                clipPath:
                                    "polygon(55% 0%,100% 0%,100% 100%,75% 100%)",
                                background:
                                    "linear-gradient(135deg,transparent,rgba(255,255,255,.06),transparent)",
                            }}
                        />

                        {/* BACKGROUND WORD */}
                        <div
                            className="
                                absolute
                                bottom-[-20px]
                                left-0
                                text-[120px]
                                font-black
                                leading-none
                                tracking-[-0.08em]
                                text-white/[0.03]
                                pointer-events-none
                                select-none
                            "
                        >
                            CONTACT
                        </div>

                        <div className="relative z-10 h-full flex flex-col">

                            {/* TITLE */}
                            <p className="text-xs uppercase tracking-[0.18em] text-white/80">
                                Let's Connect
                            </p>

                            {/* STATUS */}
                            <div className="mt-4">

                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-lime-500 shadow-[0_0_15px_rgba(132,204,22,.8)]" />

                                    <span className="text-white font-medium">
                                        Available
                                    </span>
                                </div>

                                <p className="text-white/60 text-sm  ml-6">
                                    for freelance projects
                                </p>

                                <div className="w-full h-px bg-white/10 my-6" />

                                <div className="flex items-center gap-2 text-white/50">


                                    <span className="text-sm">
                                        Response Time
                                    </span>
                                </div>

                                <p className="text-white text-sm mt-2 ml-6">
                                    &lt; 24 hours
                                </p>

                            </div>

                            {/* FOOTER */}
                            <div className="mt-auto flex items-center gap-4 pt-8">

                                <motion.div
                                    whileHover={{
                                        scale: 1.08,
                                        x: 4,
                                    }}
                                    className="
                                        w-12
                                        h-12
                                        rounded-full
                                        border
                                        border-white/15
                                        bg-black/20
                                        backdrop-blur-xl
                                        flex
                                        items-center
                                        justify-center
                                        text-white
                                    "
                                >
                                    →
                                </motion.div>

                                <span className="text-white font-medium">
                                    Let's Talk
                                </span>

                            </div>

                        </div>

                        {/* DOT GRID */}
                        <div
                            className="absolute top-0 right-0 w-28 h-28 opacity-20"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at top right, black 20%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at top right, black 20%, transparent 80%)",
                            }}
                        />

                    </motion.section>

                </section>

            </section>
        </>
    );
}