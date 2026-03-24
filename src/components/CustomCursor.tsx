// src/components/CustomCursor.tsx
"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Atualiza a posição do mouse
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    // Verifica se o mouse está sobre um elemento clicável
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable = 
        window.getComputedStyle(target).cursor === 'pointer' || 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button';

      setIsHovering(isClickable);
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    // hidden md:block garante que o cursor customizado não apareça em celulares/tablets
    <div className="hidden md:block">

      {/* Ponto Central (Rápido) */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-blue-500 rounded-full pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 4, // Centraliza o ponto (metade da largura)
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1, // Some quando passa em um link
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.05 }}
      />

      {/* Anel Externo Tech Glow (Com física elástica) */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-blue-500 rounded-full pointer-events-none z-[9999] shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        animate={{
          x: mousePosition.x - 16, // Centraliza o anel
          y: mousePosition.y - 16,
          scale: isHovering ? 1.5 : 1, // Expande no hover
          backgroundColor: isHovering ? "rgba(59, 130, 246, 0.1)" : "rgba(59, 130, 246, 0)",
        }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
      />

    </div>
  );
}