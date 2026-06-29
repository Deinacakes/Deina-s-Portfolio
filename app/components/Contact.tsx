"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faFacebookF,
    faInstagram,
    faLinkedinIn,
    faGithub,
} from "@fortawesome/free-brands-svg-icons";
import {
    faEnvelope,
    faPhone,
    faLocation,
    faCheckCircle,
    faBriefcase,
    faFaceSmile,
    faStar,
} from "@fortawesome/free-solid-svg-icons";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";

import Image from "next/image";
export default function Contact() {
    const [activeCard, setActiveCard] = useState<string | null>(null);
    const [activeTopCard, setActiveTopCard] = useState<string | null>(null);

    return (
        <>
            {/* LEFT */}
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
                    LET'S TALK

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
                    LET'S
                    <br />
                    TALK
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
        z-10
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
                <div
                    className="
        absolute
        top-4
        left-4
        right-4
        sm:top-6
        sm:left-6
        sm:right-6
        z-30
        flex
        items-start
        justify-between
        gap-3
        sm:gap-4
    "
                >
                    {/* LOCATION */}
                    <div className="flex items-start gap-2 sm:gap-3 min-w-0">

                        <div className="mt-1 shrink-0">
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
                            <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-zinc-500">
                                Creative Developer
                            </p>

                            <p className="text-[11px] sm:text-sm font-medium text-white">
                                Based in Manila, PH
                            </p>
                        </div>

                    </div>

                    {/* AVAILABILITY */}
                    <div className="text-right shrink-0">

                        <div className="flex items-center justify-end gap-1 sm:gap-2">
                            <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />

                            <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-zinc-500">
                                Available
                            </span>
                        </div>

                        <p className="text-[11px] sm:text-sm font-medium text-white mt-1">
                            For Freelance
                        </p>

                    </div>
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        delay: 0.2,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
        absolute
        left-4
        right-4
        bottom-36
        sm:left-8
        sm:right-auto
        sm:bottom-56
        z-20
        max-w-[320px]
    "
                >
                    <p className="text-zinc-300 text-2xl sm:text-4xl font-light leading-none">
                        Let's
                    </p>

                    <h1 className="text-white font-bold leading-[0.9] tracking-[-0.06em] text-4xl sm:text-5xl md:text-6xl">
                        Work Together
                    </h1>

                    <p className="mt-4 sm:mt-5 text-zinc-400 text-sm sm:text-base leading-relaxed max-w-[260px]">
                        Have a project in mind or just want to say hello? I'd love to hear from you.
                    </p>
                </motion.div>

                <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                    }}
                    className="
        absolute
        left-4
        right-4
        bottom-4
        sm:left-auto
        sm:right-6
        sm:bottom-10
        sm:w-[260px]
        z-[20]
        rounded-[32px]
        p-5
        sm:p-6
        backdrop-blur-xl
        border
        border-white/10
        bg-black/40
        shadow-[0_20px_50px_rgba(0,0,0,.5)]
    "
                >
                    <div className="flex items-center gap-4">
                        <div
                            className="
                flex
                items-center
                justify-center
                w-12
                h-12
                sm:w-14
                sm:h-14
                rounded-full
                border
                border-white/10
                text-red-500
                text-xl
                sm:text-2xl
                shrink-0
            "
                        >
                            ✳
                        </div>

                        <div>
                            <h3 className="text-white text-base sm:text-lg font-semibold leading-tight">
                                Let's create something
                                <br />
                                great together.
                            </h3>

                            <p className="text-zinc-500 text-xs sm:text-sm mt-2">
                                Available for freelance projects
                            </p>
                        </div>
                    </div>
                </motion.div>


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
                        LET'S TALK
                    </h1>

                    <p className="mt-2 text-sm sm:text-lg md:text-xl lg:text-xl text-zinc-700">
                        Have a project in mind? Let's Exhange ideas!
                    </p>
                </section>

                {/* MIDDLE ROW */}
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

                    <motion.section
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
                        className="
                        w-full
                        lg:flex-1
                        rounded-3xl
                        bg-[#090909]
                        p-4
                        sm:p-5
                        lg:p-6
                        flex
                        flex-col
                        gap-3
                        sm:gap-4
                    ">


                        <span className="absolute text-[3rem] sm:text-[4rem] font-black text-white/[0.08] leading-none">
                            01
                        </span>

                        <p className="text-red-500 text-xs sm:text-sm uppercase tracking-[0.25em] sm:tracking-[0.3em]">
                            CONTACT PROFILE
                        </p>

                        <p className="mt-2 sm:mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                            Contact me thru the following
                        </p>

                        {/*  email */}
                        <motion.div
                            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 60px rgba(239,68,68,.12)", borderColor: "rgba(239,68,68,.25)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="
    group
    relative
    flex
    items-center
    justify-between
    rounded-2xl
    sm:rounded-3xl
    border
    border-white/5
    bg-gradient-to-br
    from-white/[0.03]
    to-transparent
    p-3
    sm:p-4
    cursor-pointer
    overflow-hidden
"
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: "radial-gradient(circle at left center, rgba(220,38,38,.18) 0%, transparent 70%)" }}
                            />

                            <div
                                className="relative flex items-center gap-4"
                                style={{ background: "radial-gradient(circle, rgba(228,90,90,.15) 0%, rgba(220,38,38,.05) 80%, transparent 100%)" }}
                            >
                                <motion.div
                                    whileHover={{ rotate: -10, scale: 1.08 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className="
    flex
    h-11
    w-11
    sm:h-14
    sm:w-14
    items-center
    justify-center
    rounded-xl
    sm:rounded-2xl
    bg-gradient-to-br
    from-red-700
    to-red-900
    shadow-[0_0_30px_rgba(239,68,68,.25)]
"
                                >
                                    <FontAwesomeIcon icon={faEnvelope} className="text-white text-xl" />
                                </motion.div>

                                <div>
                                    <h3 className="text-white font-medium">Gmail</h3>
                                    <p className="text-zinc-400 text-sm">ronquillo.deinasophi@gmail.com</p>

                                </div>
                            </div>

                            <motion.span whileHover={{ x: 4, y: -4 }} className="relative text-zinc-500 text-xl">
                                ↗
                            </motion.span>
                        </motion.div>

                        {/*  phone */}
                        <motion.div
                            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 60px rgba(239,68,68,.12)", borderColor: "rgba(239,68,68,.25)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="
    group
    relative
    flex
    items-center
    justify-between
    rounded-2xl
    sm:rounded-3xl
    border
    border-white/5
    bg-gradient-to-br
    from-white/[0.03]
    to-transparent
    p-3
    sm:p-4
    cursor-pointer
    overflow-hidden
"
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: "radial-gradient(circle at left center, rgba(220,38,38,.18) 0%, transparent 70%)" }}
                            />

                            <div
                                className="relative flex items-center gap-4"
                                style={{ background: "radial-gradient(circle, rgba(228,90,90,.15) 0%, rgba(220,38,38,.05) 80%, transparent 100%)" }}
                            >
                                <motion.div
                                    whileHover={{ rotate: -10, scale: 1.08 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className="
    flex
    h-11
    w-11
    sm:h-14
    sm:w-14
    items-center
    justify-center
    rounded-xl
    sm:rounded-2xl
    bg-gradient-to-br
    from-red-700
    to-red-900
    shadow-[0_0_30px_rgba(239,68,68,.25)]
"
                                >
                                    <FontAwesomeIcon icon={faPhone} className="text-white text-xl" />
                                </motion.div>

                                <div>
                                    <h3 className="text-white font-medium">Phone</h3>
                                    <p className="text-zinc-400 text-sm">+63 9174542707</p>
                                </div>
                            </div>

                            <motion.span whileHover={{ x: 4, y: -4 }} className="relative text-zinc-500 text-xl">
                                ↗
                            </motion.span>
                        </motion.div>

                        {/*  Location */}
                        <motion.div
                            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 60px rgba(239,68,68,.12)", borderColor: "rgba(239,68,68,.25)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="
    group
    relative
    flex
    items-center
    justify-between
    rounded-2xl
    sm:rounded-3xl
    border
    border-white/5
    bg-gradient-to-br
    from-white/[0.03]
    to-transparent
    p-3
    sm:p-4
    cursor-pointer
    overflow-hidden
"
                        >
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: "radial-gradient(circle at left center, rgba(220,38,38,.18) 0%, transparent 70%)" }}
                            />

                            <div
                                className="relative flex items-center gap-4"
                                style={{ background: "radial-gradient(circle, rgba(228,90,90,.15) 0%, rgba(220,38,38,.05) 80%, transparent 100%)" }}
                            >
                                <motion.div
                                    whileHover={{ rotate: -10, scale: 1.08 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className="
    flex
    h-11
    w-11
    sm:h-14
    sm:w-14
    items-center
    justify-center
    rounded-xl
    sm:rounded-2xl
    bg-gradient-to-br
    from-red-700
    to-red-900
    shadow-[0_0_30px_rgba(239,68,68,.25)]
"
                                >
                                    <FontAwesomeIcon icon={faLocation} className="text-white text-xl" />
                                </motion.div>

                                <div>
                                    <h3 className="text-white font-medium">Location</h3>
                                    <p className="text-zinc-400 text-sm">Taguig, Metro Manila PH</p>
                                </div>
                            </div>

                            <motion.span whileHover={{ x: 4, y: -4 }} className="relative text-zinc-500 text-xl">
                                ↗
                            </motion.span>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 60px rgba(239,68,68,.12)", borderColor: "rgba(239,68,68,.25)" }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className="
    group
    relative
    rounded-2xl
    sm:rounded-3xl
    border
    border-white/5
    bg-gradient-to-br
    from-white/[0.03]
    to-transparent
    p-4
    sm:p-6
    overflow-hidden
"
                        >

                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{ background: "radial-gradient(circle at left center, rgba(220,38,38,.18) 0%, transparent 70%)" }}
                            />

                            <div className="relative flex items-center justify-between mb-5">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center text-zinc-300 rounded-xl sm:rounded-2xl bg-gradient-to-br from-red-700 to-red-900 shadow-[0_0_30px_rgba(239,68,68,.25)]">
                                        <FontAwesomeIcon icon={faGlobe} />
                                    </div>

                                    <div>
                                        <h3 className="text-white text-lg sm:text-xl font-semibold">
                                            Follow Me
                                        </h3>


                                        <p className="text-zinc-500 text-xs sm:text-sm">
                                            Let's connect online
                                        </p>
                                    </div>
                                </div>

                                <motion.span whileHover={{ x: 4, y: -4 }} className="text-zinc-500 text-xl">
                                    ↗
                                </motion.span>
                            </div>

                            <div className="relative grid grid-cols-2 gap-3">

                                <a
                                    href="https://www.facebook.com/deinasauur"
                                    target="_blank"
                                    className="
    flex
    items-center
    justify-center
    gap-2
    rounded-xl
    sm:rounded-2xl
    border
    border-white/5
    bg-white/[0.02]
    px-3
    py-2
    sm:px-4
    sm:py-3
    text-xs
    sm:text-sm
    text-zinc-300
    hover:border-red-500/30
    hover:bg-red-500/10
    transition-all
"
                                >
                                    <FontAwesomeIcon icon={faFacebookF} />
                                    <span>Facebook</span>
                                </a>

                                <a
                                    href="https://www.instagram.com/_heyitsdei?fbclid=IwY2xjawShsRFleHRuA2FlbQIxMABicmlkETE2YTVpUUQ3WlNuQTRoRFYwc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoBgds6A1WUspcmSpthGYb3k_Ke_A1najZn8tthcWfUHXx2SPiccCGFMMYJt_aem_wtUAKNv2Zsuz8y501RAcFw"
                                    target="_blank"
                                    className="
    flex
    items-center
    justify-center
    gap-2
    rounded-xl
    sm:rounded-2xl
    border
    border-white/5
    bg-white/[0.02]
    px-3
    py-2
    sm:px-4
    sm:py-3
    text-xs
    sm:text-sm
    text-zinc-300
    hover:border-red-500/30
    hover:bg-red-500/10
    transition-all
"
                                >
                                    <FontAwesomeIcon icon={faInstagram} />
                                    <span>Instagram</span>
                                </a>

                                <a
                                    href="www.linkedin.com/in/deina-sophia-ronquillo-b337b028b"
                                    target="_blank"
                                    className="
    flex
    items-center
    justify-center
    gap-2
    rounded-xl
    sm:rounded-2xl
    border
    border-white/5
    bg-white/[0.02]
    px-3
    py-2
    sm:px-4
    sm:py-3
    text-xs
    sm:text-sm
    text-zinc-300
    hover:border-red-500/30
    hover:bg-red-500/10
    transition-all
"
                                >
                                    <FontAwesomeIcon icon={faLinkedinIn} />
                                    <span>LinkedIn</span>
                                </a>

                                <a
                                    href="https://github.com/Deinacakes"
                                    target="_blank"
                                    className="
    flex
    items-center
    justify-center
    gap-2
    rounded-xl
    sm:rounded-2xl
    border
    border-white/5
    bg-white/[0.02]
    px-3
    py-2
    sm:px-4
    sm:py-3
    text-xs
    sm:text-sm
    text-zinc-300
    hover:border-red-500/30
    hover:bg-red-500/10
    transition-all
"
                                >
                                    <FontAwesomeIcon icon={faGithub} />
                                    <span>GitHub</span>
                                </a>

                            </div>
                        </motion.div>



                    </motion.section>


                    <motion.section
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
                        className="relative rounded-[28px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#111] via-[#090909] to-black p-6"
                    >
                        {/* Glow */}
                        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-red-600/20 blur-[120px]" />

                        <div className="relative">
                            <div className="absolute -top-24 -left-24 h-56 w-56 rounded-full bg-red-600/20 blur-[120px]" />

                            <span className="absolute text-[4rem] font-black text-white/[0.08] leading-none">
                                02
                            </span>
                        </div>

                        <div className="relative z-10 flex h-full flex-col">
                            <p className="text-red-500 text-sm uppercase tracking-[0.3em]">
                                Professional Profile
                            </p>

                            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-white">
                                Why Work With Me
                            </h2>

                            <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
                                Building modern digital experiences with a balance
                                of design, usability and technical precision.
                            </p>

                            {/* STATS */}
                            <div className="mt-4 grid grid-cols-3 gap-4">
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    className="rounded-[24px] border border-red-500/20 bg-gradient-to-b from-white/[0.04] to-transparent p-3 sm:p-5"
                                >
                                    <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-red-500/20 bg-red-500/10">
                                        <FontAwesomeIcon
                                            icon={faStar}
                                            className="text-red-500"
                                        />
                                    </div>

                                    <h3 className="text-2xl sm:text-4xl font-bold text-white">
                                        2+
                                    </h3>

                                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
                                        Years
                                    </p>

                                    <p className="text-[11px] sm:text-sm text-zinc-500">
                                        Experience
                                    </p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ y: -4 }}
                                    className="rounded-[24px] border border-red-500/20 bg-gradient-to-b from-white/[0.04] to-transparent p-3 sm:p-5"
                                >
                                    <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-red-500/20 bg-red-500/10">
                                        <FontAwesomeIcon
                                            icon={faBriefcase}
                                            className="text-red-500"
                                        />
                                    </div>

                                    <h3 className="text-2xl sm:text-4xl font-bold text-white">
                                        20+
                                    </h3>

                                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
                                        Projects
                                    </p>

                                    <p className="text-[11px] sm:text-sm text-zinc-500">
                                        Delivered
                                    </p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ y: -4 }}
                                    className="rounded-[24px] border border-red-500/20 bg-gradient-to-b from-white/[0.04] to-transparent p-3 sm:p-5"
                                >
                                    <div className="mb-3 sm:mb-4 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border border-red-500/20 bg-red-500/10">
                                        <FontAwesomeIcon
                                            icon={faFaceSmile}
                                            className="text-red-500"
                                        />
                                    </div>

                                    <h3 className="text-2xl sm:text-4xl font-bold text-white">
                                        98%
                                    </h3>

                                    <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-zinc-400">
                                        Client
                                    </p>

                                    <p className="text-[11px] sm:text-sm text-zinc-500">
                                        Satisfaction
                                    </p>
                                </motion.div>
                            </div>

                            {/* RECOMMENDATION */}
                            <motion.section
                                whileHover={{ y: -6 }}
                                className="relative overflow-hidden rounded-[32px] border border-red-500/15 bg-[#090909] p-8 mt-4"
                            >
                                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-red-500 via-red-400/40 to-transparent" />

                                <span className="absolute top-4 left-6 text-[4rem] font-black text-white/[0.08]">
                                    03
                                </span>

                                <div className="relative z-10">
                                    <p className="pl-16 text-[11px] uppercase tracking-[0.35em] text-red-500">
                                        Professional Recommendation
                                    </p>

                                    <div className="mt-8 flex flex-col sm:flex-row gap-5">
                                        <div className="text-5xl sm:text-7xl leading-none text-red-500">
                                            ❝
                                        </div>

                                        <p className="text-xs sm:text-sm leading-relaxed text-white">
                                            Deina consistently delivers clean,
                                            scalable solutions while maintaining
                                            a strong focus on user experience and
                                            modern design principles.
                                        </p>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between border-t border-red-500/20 pt-5">
                                        <span className="text-red-500 text-xs sm:text-sm">
                                            Verified Professional Recommendation
                                        </span>

                                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-500/30 shrink-0">
                                            <FontAwesomeIcon
                                                icon={faCheckCircle}
                                                className="text-red-500"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.section>
                        </div>

                        <div
                            className="absolute bottom-0 right-0 w-24 h-24 opacity-30"
                            style={{
                                backgroundImage: `
                radial-gradient(circle, rgb(255,255,255) 1px, transparent 1px)
            `,
                                backgroundSize: "8px 8px",
                                maskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 100%)",
                                WebkitMaskImage:
                                    "radial-gradient(circle at bottom right, black 10%, transparent 100%)",
                            }}
                        />
                    </motion.section>


                </motion.section>


            </section>
        </>
    );
}