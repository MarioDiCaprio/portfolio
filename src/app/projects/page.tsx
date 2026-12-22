import React from "react";
import Tag from "@/components/Tag";

const tableCellClass = "min-w-[100px] py-4 pr-8 align-top";

interface TableRowProps {
    year: number | string;
    name: string;
    madeAt: string;
    technologies: string[];
}

const TableRow: React.FC<TableRowProps> = ({ year, name, madeAt, technologies }) => (
    <tr>
        <td className={`${tableCellClass} text-woodsmoke-300`}>
            {year}
        </td>
        <th scope="row" className={`${tableCellClass} font-normal`}>
            {name}
        </th>
        <td className={`${tableCellClass} text-woodsmoke-300`}>
            {madeAt}
        </td>
        <td className={tableCellClass}>
            <ul className="list-none flex gap-3 flex-wrap">
                {technologies.map((technology) => (
                    <li key={technology}>
                        <Tag>{technology}</Tag>
                    </li>
                ))}
            </ul>
        </td>
    </tr>
);

export default function Projects() {
    return (
        <section
            aria-labelledby="gallery-heading"
            className="max-w-[1200px] w-full mx-auto p-5"
        >
            <header>
                <h1 id="gallery-heading" className="text-4xl">
                    Project Gallery
                </h1>
            </header>

            <div className="w-full mt-5 overflow-x-auto">
                <table className="w-full min-w-[1000px] text-left text-sm">
                    <thead>
                        <tr>
                            <th scope="col" className={tableCellClass}>Year</th>
                            <th scope="col" className={tableCellClass}>Project</th>
                            <th scope="col" className={tableCellClass}>Made At</th>
                            <th scope="col" className={tableCellClass}>Keywords</th>
                        </tr>
                    </thead>
                    <tbody>
                        <TableRow
                            year={2026}
                            name="SAP Clean Core Migration"
                            madeAt="Wieland-Werke AG"
                            technologies={["ATAM", "SAP S/4HANA", "SAP BTP", "ABAP"]}
                        />
                        <TableRow
                            year={2025}
                            name="GoDrive | Cloud Storage System"
                            madeAt="DHBW Heidenheim"
                            technologies={["React", "Go", "MinIO", "Postgres", "NGINX", "Docker"]}
                        />
                        <TableRow
                            year={2025}
                            name="Materials Search Prototype"
                            madeAt="Wieland-Werke AG"
                            technologies={["Python", "Embeddings", "Azure AI", "Azure Functions", "Vue"]}
                        />
                        <TableRow
                            year={2024}
                            name="Internal Device Configurator"
                            madeAt="Wieland-Werke AG"
                            technologies={["SAP OpenUI5", "JavaScript", "Java", "Hibernate", "Oracle DB"]}
                        />
                        <TableRow
                            year={2024}
                            name="Spaces | Social Media Clone"
                            madeAt="DHBW Heidenheim"
                            technologies={["C#", "Blazor", "ASP.NET", "Postgres", "Docker"]}
                        />
                        <TableRow
                            year={2024}
                            name="Customer Platform Migration"
                            madeAt="Wieland-Werke AG"
                            technologies={["Vue", "Bootstrap", "Sass", "Storybook", "Vitest"]}
                        />
                        <TableRow
                            year={2023}
                            name="Complexify | Complex Function Visualizer"
                            madeAt="Personal Project"
                            technologies={["React", "Next.js", "Redux Toolkit", "OpenGL", "ANTLR4"]}
                        />
                    </tbody>
                </table>
            </div>
        </section>
    );
}
