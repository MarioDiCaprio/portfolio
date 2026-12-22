import React from "react";
import Image from "next/image";

const AboutMe: React.FC = () => (
    <section
        aria-labelledby="about-heading"
        className="relative w-full max-w-3xl mx-auto my-32 px-5 flex flex-col items-center gap-8"
    >
        <h2 id="about-heading" className="title mb-5 text-center">
            A Little About Myself
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
            <div className="relative w-[200px] lg:w-[300px] aspect-square mx-auto rounded-full overflow-hidden">
                <Image
                    fill
                    sizes="(max-width: 1024px) 200px, 300px"
                    src="/app/about/profile-pic.png"
                    alt="Mario Di Caprio"
                    className="object-cover"
                />
            </div>
            <div className="text-center lg:text-left text-woodsmoke-200 flex flex-col gap-4">
                <p>
                    I am experienced in many full-stack technologies and am passionate about
                    building user-friendly, accessible websites. I have worked with multiple
                    agile teams on both academic and enterprise projects.
                </p>
                <p>
                    Outside of work, you can find me in the gym, hanging out with my boyfriend,
                    or more recently, playing Yu-Gi-Oh!
                </p>
            </div>
        </div>
    </section>
);

export default AboutMe;
