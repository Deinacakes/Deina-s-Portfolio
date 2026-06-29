"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
    SiReact,
    SiNextdotjs,
    SiFigma,
    SiCanva
} from "react-icons/si";
import { HiOutlineDocumentText } from "react-icons/hi2";
import { PiCoffeeDuotone } from "react-icons/pi";
import { PiGraduationCapDuotone } from "react-icons/pi";
import { FaMobileAlt } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { SiTailwindcss } from "react-icons/si";
import { RiImageEditLine } from "react-icons/ri";
import { SiJavascript, SiMysql, SiGit, SiBootstrap, SiFramer } from "react-icons/si";
export default function About() {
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
                    ABOUT ME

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
text-[12rem]
md:text-[12rem]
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
                    ABOUT ME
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


                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="absolute left-8 bottom-56 z-20 ">
                    <p className="text-red-500 text-sm font-medium mb-2">
                        Hi, I'm
                    </p>

                    <h1 className="text-white font-bold leading-[0.88] tracking-[-0.06em] text-6xl">
                        Deina<span className="text-red-500">.</span>
                    </h1>

                    <p className="mt-4 text-zinc-400 text-lg">
                        Creative Developer
                        <br />
                        & UI/UX Designer
                    </p>

                    <div className="mt-8 max-w-[260px]">

                        <div className="w-10 h-px bg-red-500 mb-6" />

                        <p className="text-zinc-500 text-[11px] leading-[2.1] tracking-[0.03em]">
                            I transform ideas into meaningful visual experiences.
                            With a passion for design and a keen eye for detail,
                            I help brands connect, communicate, and leave a
                            lasting impression.
                        </p>

                    </div>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute right-8 bottom-10 z-20 max-w-[250px]"
                >
                    <span className="text-red-500 text-5xl leading-none text-end">
                        "
                    </span>

                    <p className="text-zinc-300 text-sm leading-loose italic text-end">
                        Great design is where creativity,
                        technology and purpose meet.
                    </p>

                    <p className="mt-4 text-zinc-600 text-[11px] uppercase tracking-[0.2em] text-end">
                        Deina Sophia Ronquillo
                    </p>
                </motion.div>


                {/* About me  */}
                <div className="absolute top-6 left-6 right-6 z-30 flex items-start justify-between">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                        About Me
                    </p>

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
                        ABOUT ME
                    </h1>

                    <p className="mt-2 text-base sm:text-lg md:text-xl lg:text-xl text-zinc-700">
                        Sharing a little introduction about myslef.
                    </p>


                    <motion.div
    animate={{
        opacity: [0.4, 1, 0.4],
    }}
    transition={{
        duration: 1,
        repeat: Infinity,
    }}
    className="absolute right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4"
>
    <span className=" text-sm uppercase tracking-[0.35em] text-red-400 justify-end">
        SCROLL <br/> DOWN
    </span>

   


</motion.div>
                </section>

                {/* CARDS */}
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
    className="grid grid-cols-2 md:grid-cols-4 gap-4"
>

                    {/* EXPERIENCE */}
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
                        className="group relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br from-black via-[#080808] to-[#151515]"
                    >
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-red-500/10 blur-[80px]" />
                        </div>

                        <motion.div
                            className="relative z-10"
                            whileHover={{ y: -2 }}
                        >
                            <div className="flex justify-end text-white/50 text-xl">
                                ↗
                            </div>

                            <h2 className="mt-2 text-white text-6xl font-bold tracking-[-0.06em]">
                                2+
                            </h2>

                            <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
                                Years
                                <br />
                                Experience
                            </p>
                        </motion.div>

                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                            }}
                        />
                    </motion.div>

                    {/* PROJECTS */}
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
                        className="group relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br from-[#1a1a1a] via-[#111] to-[#262626]"
                    >
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 blur-[80px]" />

                        <motion.div
                            className="relative z-10"
                            whileHover={{ y: -2 }}
                        >
                            <div className="flex justify-end text-white/50 text-xl">
                                ↗
                            </div>

                            <h2 className="mt-2 text-white text-6xl font-bold tracking-[-0.06em]">
                                30+
                            </h2>

                            <p className="mt-4 text-zinc-400 text-sm leading-relaxed">
                                Projects
                                <br />
                                Completed
                            </p>
                        </motion.div>

                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                            }}
                        />
                    </motion.div>

                    {/* TECHNOLOGIES */}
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
                        className="group relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br from-[#4d0505] via-[#7c0909] to-[#b20d0d]"
                    >
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-[80px]" />

                        <motion.div
                            className="relative z-10"
                            whileHover={{ y: -2 }}
                        >
                            <div className="flex justify-end text-white/70 text-xl">
                                ↗
                            </div>

                            <h2 className="mt-2 text-white text-6xl font-bold tracking-[-0.06em]">
                                10+
                            </h2>

                            <p className="mt-4 text-white/80 text-sm leading-relaxed">
                                Technologies
                                <br />
                                Mastered
                            </p>
                        </motion.div>

                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                            }}
                        />
                    </motion.div>

                    {/* LEARNING */}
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
                        className="group relative overflow-hidden rounded-[28px] p-6 bg-gradient-to-br from-[#8d0909] via-[#c51616] to-[#ef4444]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

                        <motion.div
                            className="relative z-10"
                            whileHover={{ y: -2 }}
                        >
                            <div className="flex justify-end text-white/80 text-xl">
                                ↗
                            </div>

                            <h2 className="mt-2 text-white text-6xl font-bold tracking-[-0.06em]">
                                ∞
                            </h2>

                            <p className="mt-4 text-white/90 text-sm leading-relaxed">
                                Always
                                <br />
                                Learning
                            </p>
                        </motion.div>

                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)",
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 80%)",
                            }}
                        />
                    </motion.div>

                </motion.section>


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
    }}className="flex gap-4">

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
                        className="relative overflow-visible rounded-[32px] border border-white/10 bg-gradient-to-br from-black via-[#090909] to-[#141414] p-8"
                    >

                    
                     <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-600/10 blur-[120px]" />

                    {/* NUMBER */}
                    <span className="absolute top-4 left-6 text-[4rem] font-black text-white/[0.05]">
                        02+  
                    </span>

                    {/* DOT PATTERN */}
                    <div
                        className="absolute right-0 bottom-0 h-40 w-40 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, rgba(239,68,68,.9) 1px, transparent 1px)",
                            backgroundSize: "10px 10px",
                        }}
                    />
                        <div className="relative z-10">

                            <h3 className="flex items-center gap-3 text-3xl font-semibold text-white">
                                <span className="text-red-500">*</span>
                                My Approach
                            </h3>

                            <div className="mt-6 mb-6 h-px w-full bg-gradient-to-r from-red-500 to-transparent" />

                            <p className="max-w-[420px] leading-[2] text-zinc-400">
                                I believe great products come from the perfect blend of strategy,
                                creativity, and technology. My process is collaborative,
                                iterative, and user centered.
                            </p>

                            <div className="mt-8 space-y-4">

                                {[
                                    "Research & Strategy",
                                    "Design & Wireframing",
                                    "Development",
                                    "Testing & Launch",
                                    "Support & Optimization"
                                ].map((item, index) => (
                                    <motion.div
                                        key={item}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            delay: index * 0.08,
                                            duration: 0.5
                                        }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
                                            ✓
                                        </div>

                                        <span className="text-zinc-300">
                                            {item}
                                        </span>
                                    </motion.div>
                                ))}

                            </div>

                            <div className="mt-10 flex gap-4">

                                {/* BEYOND CODING */}
                                <motion.button
                                    whileHover={{
                                        y: -8,
                                        scale: 1.03,
                                        transition: {
                                            type: "spring",
                                            stiffness: 250,
                                            damping: 18,
                                        },
                                    }}
                                    className="relative flex-1 overflow-hidden rounded-[24px] border border-red-500/20 bg-gradient-to-br from-[#140404] via-black to-[#220707] p-5 shadow-[0_0_50px_rgba(239,68,68,.15)]"
                                >

                                    <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none">

                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{
                                                duration: 8,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                            className="absolute inset-[-100%]"
                                            style={{
                                                background:
                                                    "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(239,68,68,.9) 330deg, transparent 360deg)",
                                            }}
                                        />

                                        <div className="absolute inset-[1px] rounded-[23px] bg-gradient-to-br from-[#140404] via-black to-[#220707]" />

                                    </div>

                                    <div className="relative z-10">

                                        <div className="flex items-center justify-between">
                                            <PiCoffeeDuotone
                                                size={22}
                                                className="text-red-400"
                                            />

                                            <span className="text-white/50">
                                                ↗
                                            </span>
                                        </div>

                                        <h4 className="mt-4 font-medium text-white">
                                            Beyond Coding
                                        </h4>

                                        <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                                            My passions and interests outside of work.
                                        </p>

                                        <p className="mt-4 text-sm text-red-400">
                                            Explore More →
                                        </p>

                                    </div>

                                </motion.button>

                                {/* RESUME */}
                                <motion.button
                                    whileHover={{
                                        y: -8,
                                        scale: 1.03,
                                        transition: {
                                            type: "spring",
                                            stiffness: 250,
                                            damping: 18,
                                        },
                                    }}
                                    className="relative flex-1 overflow-hidden rounded-[24px] border border-red-500/20 bg-gradient-to-br from-[#180404] via-black to-[#250707] p-5 shadow-[0_0_50px_rgba(239,68,68,.18)]"
                                >

                                    <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none">

                                        <motion.div
                                            animate={{ rotate: 360 }}
                                            transition={{
                                                duration: 8,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }}
                                            className="absolute inset-[-100%]"
                                            style={{
                                                background:
                                                    "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(239,68,68,.9) 330deg, transparent 360deg)",
                                            }}
                                        />

                                        <div className="absolute inset-[1px] rounded-[23px] bg-gradient-to-br from-[#180404] via-black to-[#250707]" />

                                    </div>

                                    <div className="relative z-10">

                                        <div className="flex items-center justify-between">
                                            <HiOutlineDocumentText
                                                size={22}
                                                className="text-red-400"
                                            />

                                            <span className="text-white/50">
                                                ↗
                                            </span>
                                        </div>

                                        <h4 className="mt-4 font-medium text-white">
                                            Resume
                                        </h4>

                                        <p className="mt-2 text-sm text-zinc-500">
                                            Download my full resume.
                                        </p>

                                        <p className="mt-4 text-sm text-red-400">
                                            Download PDF →
                                        </p>

                                    </div>

                                </motion.button>

                            </div>

                        </div>

                    </motion.div>

                    {/* EXPERTISE */}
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
                        className="relative overflow-visible rounded-[32px] border border-white/10 bg-gradient-to-br from-black via-[#090909] to-[#141414] p-8"
                    >

                     <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-600/10 blur-[120px]" />

                    {/* NUMBER */}
                    <span className="absolute top-4 left-6 text-[4rem] font-black text-white/[0.05]">
                        03
                    </span>

                    {/* DOT PATTERN */}
                    <div
                        className="absolute right-0 bottom-0 h-40 w-40 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, rgba(239,68,68,.9) 1px, transparent 1px)",
                            backgroundSize: "10px 10px",
                        }}
                    />
                                        {/* Glow */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-transparent" />

                                        <div className="relative z-10">

                                            <h3 className="text-white text-3xl font-semibold flex items-center gap-3">
                                                <span className="text-red-500">*</span>
                                                Expertise
                                            </h3>

                                            <div className="w-full h-px mt-6 mb-8 bg-gradient-to-r from-red-500 to-transparent" />

                                            <div className="grid grid-cols-4 gap-4">

                                                {/* REACT */}
                                                <motion.div
                                                    whileHover={{ y: -4, scale: 1.03 }}
                                                    className="col-span-2 h-[150px] rounded-[24px] bg-gradient-to-br from-[#5e0808] via-[#220303] to-black border border-red-500/20 flex flex-col items-center justify-center"
                                                >
                                                    <SiReact size={52} className="text-red-300" />

                                                    <span className="mt-4 text-white text-lg font-medium">
                                                        React
                                                    </span>

                                                    <span className="text-red-300 text-xs mt-1">
                                                        Frontend Development
                                                    </span>
                                                </motion.div>

                                                {/* ASP.NET */}
                                                <motion.div
                                                    whileHover={{ y: -4, scale: 1.03 }}
                                                    className="col-span-2 h-[150px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center"
                                                >
                                                    <TbBrandCSharp size={52} className="text-red-400" />

                                                    <span className="mt-4 text-white text-lg font-medium">
                                                        ASP.NET
                                                    </span>

                                                    <span className="text-zinc-500 text-xs mt-1">
                                                        Enterprise Applications
                                                    </span>
                                                </motion.div>

                                                {/* React Native */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <FaMobileAlt size={34} className="text-white" />
                                                    <span className="mt-3 text-white text-sm text-center">React Native</span>
                                                </motion.div>

                                                {/* Next */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#5e0808] to-[#210303] border border-red-500/20 flex flex-col items-center justify-center">
                                                    <SiNextdotjs size={34} className="text-white" />
                                                    <span className="mt-3 text-white text-sm">Next.js</span>
                                                </motion.div>

                                                {/* Tailwind */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <SiTailwindcss size={34} className="text-red-400" />
                                                    <span className="mt-3 text-white text-sm">Tailwind</span>
                                                </motion.div>

                                                {/* Framer */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#5e0808] to-[#210303] border border-red-500/20 flex flex-col items-center justify-center">
                                                    <SiFramer size={34} className="text-white" />
                                                    <span className="mt-3 text-white text-sm">Framer</span>
                                                </motion.div>

                                                {/* FIGMA */}
                                                <motion.div
                                                    whileHover={{ y: -4, scale: 1.03 }}
                                                    className="col-span-2 h-[140px] rounded-[24px] bg-gradient-to-br from-[#5e0808] via-[#220303] to-black border border-red-500/20 flex flex-col items-center justify-center"
                                                >
                                                    <SiFigma size={42} className="text-white" />

                                                    <span className="mt-4 text-white font-medium">
                                                        Figma
                                                    </span>

                                                    <span className="text-red-300 text-xs mt-1">
                                                        UI / UX Design
                                                    </span>
                                                </motion.div>

                                                {/* Photoshop */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[140px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <RiImageEditLine size={36} className="text-red-400" />
                                                    <span className="mt-3 text-white text-sm">Photoshop</span>
                                                </motion.div>

                                                {/* Canva */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[140px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <SiCanva size={30} className="text-white" />
                                                    <span className="mt-3 text-white text-sm">Canva</span>
                                                </motion.div>



                                                {/* MySQL */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <SiMysql size={34} className="text-red-400" />
                                                    <span className="mt-3 text-white text-sm">MySQL</span>
                                                </motion.div>

                                                {/* Git */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#5e0808] to-[#210303] border border-red-500/20 flex flex-col items-center justify-center">
                                                    <SiGit size={34} className="text-white" />
                                                    <span className="mt-3 text-white text-sm">Git</span>
                                                </motion.div>

                                                {/* Bootstrap */}
                                                <motion.div whileHover={{ y: -4, scale: 1.03 }} className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#111] to-black border border-white/10 flex flex-col items-center justify-center">
                                                    <SiBootstrap size={34} className="text-red-400" />
                                                    <span className="mt-3 text-white text-sm">Bootstrap</span>
                                                </motion.div>
                                                {/* JavaScript */}
                                                <motion.div
                                                    whileHover={{ y: -4, scale: 1.03 }}
                                                    className="h-[120px] rounded-[24px] bg-gradient-to-br from-[#5e0808] to-[#210303] border border-red-500/20 flex flex-col items-center justify-center"
                                                >
                                                    <SiJavascript size={34} className="text-white" />

                                                    <span className="mt-3 text-white text-sm">
                                                        JavaScript
                                                    </span>
                                                </motion.div>

                                            </div>

                                        </div>


                    </motion.div>

                </motion.section>


                {/* FOOTHER */}
                <motion.section
                    initial={{ opacity: 0, y: 80, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    className="relative overflow-visible rounded-[32px] border border-red-500/10 bg-gradient-to-r from-[#5c0505] via-[#250202] to-black p-8 flex"
                >


                    <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-red-600/10 blur-[120px]" />

                    {/* NUMBER */}
                    <span className="absolute top-4 left-6 text-[4rem] font-black text-white/[0.05]">
                        04
                    </span>

                    {/* DOT PATTERN */}
                    <div
                        className="absolute left-40 bottom-4 h-24 w-24 opacity-20"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle, rgba(239,68,68,.9) 1px, transparent 1px)",
                            backgroundSize: "10px 10px",
                        }}
                    />

                    {/* CONTENT */}
                    <div className="relative z-10 grid h-full grid-cols-2 gap-10">

                        {/* QUOTE */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="flex flex-col justify-center"
                        >

                            <span className="text-7xl leading-none font-black text-red-500">
                                ❝
                            </span>

                            <p className="mt-2 text-lg leading-relaxed text-zinc-300">
                                Code is my craft,
                                design is my passion,
                                impact is my purpose.
                            </p>

                            <p className="mt-6 italic text-red-400">
                                — Deina Sophia
                            </p>

                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="flex flex-col justify-center border-l border-white/10 pl-8"
                        >

                            <h3 className="text-3xl font-semibold text-white">
                                Let's create something
                                great together.
                            </h3>

                            <p className="mt-4 text-zinc-400">
                                I'm currently available for freelance
                                opportunities and collaborations.
                            </p>

                        </motion.div>

                        <div />

                    </div>

                    {/* EDUCATION */}
                    <motion.button
                        whileHover={{
                            y: -8,
                            scale: 1.03,
                            transition: {
                                type: "spring",
                                stiffness: 250,
                                damping: 18,
                            },
                        }}
                        className="relative overflow-hidden rounded-[24px] border border-red-500/20 bg-gradient-to-br from-[#180404] via-black to-[#250707] p-5 shadow-[0_0_50px_rgba(239,68,68,.18)]"
                    >

                        <div className="absolute inset-0 overflow-hidden rounded-[24px] pointer-events-none">

                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                    duration: 8,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                                className="absolute inset-[-100%]"
                                style={{
                                    background:
                                        "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(239,68,68,.9) 330deg, transparent 360deg)",
                                }}
                            />

                            <div className="absolute inset-[1px] rounded-[23px] bg-gradient-to-br from-[#180404] via-black to-[#250707]" />

                        </div>

                        <div className="relative z-10">

                            <div className="flex items-center justify-between">

                                <PiGraduationCapDuotone
                                    size={24}
                                    className="text-red-400"
                                />

                                <span className="text-white/50">
                                    ↗
                                </span>

                            </div>

                            <h4 className="mt-4 font-medium text-white">
                                Education
                            </h4>

                            <p className="mt-2 text-sm text-zinc-500">
                                BS Information Technology
                            </p>

                            <p className="mt-4 text-sm text-red-400">
                                View Details →
                            </p>

                        </div>

                    </motion.button>

                </motion.section>



            </section>
        </>
    );
}