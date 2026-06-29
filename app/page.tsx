"use client";

import { useState } from "react";
import "./globals.css";
import HomeHero from "./components/HomeHero";
import Contact from "./components/Contact";
import About from "./components/About";
import Projects from "./components/Projects"


export default function Home() {
  const [activePage, setActivePage] = useState("home");

  return (
    <main className="bg-[#f3f3f3] min-h-screen p-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4  h-[calc(100vh-32px)]">

        {/* SIDEBAR */}
{/* SIDEBAR */}
<section className="lg:col-span-1">
<div
    className="
        flex
        flex-row
        lg:flex-col
        items-center
        justify-between
        lg:justify-end
        gap-3
        md:gap-6
        lg:gap-16
        py-3
        lg:py-4
        flex-wrap
    "
>
        {/* LOGO */}
        <div className="relative flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 flex-shrink-0">
            <div className="absolute inset-0 rounded-full bg-red-500/20 blur-xl" />

            <div
                className="
                    relative
                    flex
                    items-center
                    justify-center
                    w-12
                    h-12
                    md:w-14
                    md:h-14
                    lg:w-16
                    lg:h-16
                    rounded-full
                    border
                    border-red-500/30
                    bg-black/50
                "
            >
                <span className="text-red-400 text-2xl md:text-3xl">
                    ⌘
                </span>
            </div>
        </div>

        {/* NAV */}
        <div
            className="
                flex
                flex-row
                lg:flex-col
                items-center
                gap-4
                md:gap-6
                lg:gap-16
                flex-shrink-0
            "
        >
            <button
                onClick={() => setActivePage("home")}
                className="vertical-nav-item drop-shadow-2xl"
            >
                HOME
            </button>

            <button
                onClick={() => setActivePage("about")}
                className="vertical-nav-item drop-shadow-2xl"
            >
                ABOUT
            </button>

            <button
                onClick={() => setActivePage("contact")}
                className="vertical-nav-item drop-shadow-2xl"
            >
                CONTACT
            </button>

            <button
                onClick={() => setActivePage("projects")}
                className="vertical-nav-item drop-shadow-2xl"
            >
                PROJECTS
            </button>
        </div>
    </div>
</section>

        {activePage === "home" && <HomeHero />}
        {activePage === "contact" && <Contact />}
        {activePage === "about" && <About />}
        {activePage === "projects" && <Projects />}
        


      </div>
    </main>
  );
}