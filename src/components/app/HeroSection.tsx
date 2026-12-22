import React from "react";
import { ArrowDown } from "lucide-react";

const HeroSection: React.FC = () => {
    return (
        <section
            aria-labelledby="hero-heading"
            className="relative w-full pt-40 flex flex-col items-center"
        >
            <header className="flex flex-col items-center">
                <h1 id="hero-heading" className="mb-4 text-center text-6xl font-bold">
                    Mario Di Caprio
                </h1>
                <p className="mb-7 text-center text-6xl font-bold text-gradient">
                    Software Developer
                </p>
                <p className="w-full max-w-[400px] text-center text-woodsmoke-200">
                    I am a full-stack engineer specializing in frontend development.
                    Currently building customer-facing web platforms at{" "}
                    <a
                        href="https://www.wieland.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline text-white underline underline-offset-4 hover:text-rose transition-colors"
                    >
                        Wieland-Werke AG
                    </a>
                    . <br /> Based in Ulm, Germany.
                </p>
            </header>
            <div
                aria-hidden="true"
                className="w-full h-full mt-20 flex justify-center items-center text-4xl"
            >
                <ArrowDown size="1em" className="motion-safe:animate-bounce" />
            </div>
        </section>
    );
};

export default HeroSection;
