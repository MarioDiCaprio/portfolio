import React, {ReactNode} from "react";
import SpotlightList from "@/components/SpotlightList";


interface ExperienceProps {
    title: string;
    subtitle: string;
    from: string;
    to?: string;
    children: ReactNode;
}

const Experience: React.FC<ExperienceProps> = ({
    title,
    subtitle,
    from,
    to,
    children,
}) => {
    return (
        <div className="grid grid-cols-3 gap-x-4 p-5">
            {/* Title & Subtitle: Row 1, Cols 2-3 */}
            <div className="col-span-2 col-start-2 flex flex-col">
                <h3 className="text-2xl font-bold">{title}</h3>
                <p className="text-lg font-bold text-neutral-300">{subtitle}</p>
            </div>

            {/* Date: Spans Rows 1-2, Col 1, centered vertically and flush left */}
            <p className="col-start-1 row-start-1 row-span-2 flex items-center justify-start text-sm text-neutral-400">
                <span className="sr-only">From </span>
                <time dateTime={from}>{from}</time>
                <span aria-hidden="true" className="mx-2">&ndash;</span>
                <span className="sr-only"> to </span>
                {typeof to === 'undefined' ? "Present" : <time dateTime={to}>{to}</time>}
            </p>

            {/* Body content: Row 2, Cols 2-3 */}
            <div className="col-span-2 col-start-2 mt-2 text-woodsmoke-200">
                {children}
            </div>
        </div>
    );
};


const experiences: ReactNode[] = [
    <Experience key="wieland-dev" title="Wieland-Werke AG" subtitle="Full-Stack Developer" from="2026">
        Transitioned into a full-time role in the Customer Platforms team after completing my dual degree.
        I develop and maintain our customer-facing web platforms, focusing on reliable backend services,
        responsive frontends, and smooth user experiences across the stack.
    </Experience>,
    <Experience key="wieland-student" title="Wieland-Werke AG" subtitle="Dual Student" from="2023" to="2026">
        Dual degree at the DHBW Heidenheim while working in cooperation with Wieland-Werke AG,
        one of the leading producers in the metal industry.
        <br />
        I have had the pleasure of working with many teams across various projects, ranging from
        fullstack web development to creating AI-assisted information retrieval systems and working
        inside the SAP ecosystem.
    </Experience>
];


const WorkExperience: React.FC = () => {
    return (
        <section className="w-full max-w-5xl mx-auto mt-40">
            <h2 className="text-center title mb-12">
                Work Experience
            </h2>
            <SpotlightList>
                {experiences}
            </SpotlightList>
        </section>
    );
};

export default WorkExperience;