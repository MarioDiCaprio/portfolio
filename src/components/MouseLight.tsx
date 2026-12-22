"use client"

import { motion } from "motion/react";
import React, {useEffect, useState} from "react";


const MouseLight: React.FC = () => {
    const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
        if (!mediaQuery.matches) return;

        function handleMouseMove(e: MouseEvent) {
            setMousePos({ x: e.clientX, y: e.clientY });
        }

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    if (!mousePos) return null;

    return (
        <motion.div
            animate={{ x: mousePos.x, y: mousePos.y }}
            transition={{ duration: 0 }}
            className="
                fixed top-0 left-0 pointer-events-none
                -translate-1/2 w-[600px] h-[600px] rounded-full
                bg-radial from-rose/20 to-transparent to-70%"
        />
    );
}

export default MouseLight;
