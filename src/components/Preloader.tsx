import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const equations = [
  "E = mc²",
  "iℏ ∂Ψ/∂t = ĤΨ",
  "∇ × B = μ₀(J + ε₀ ∂E/∂t)",
  "S = k log W",
  "e^(iπ) + 1 = 0"
];

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [eqIndex, setEqIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setEqIndex(prev => (prev + 1) % equations.length);
    }, 400);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
        >
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Cinematic glowing rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-white/10 border-t-blue-500/50"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              className="absolute inset-4 rounded-full border border-white/10 border-b-purple-500/50"
            />
            
            {/* Math Equations flashing */}
            <AnimatePresence mode="wait">
              <motion.div
                key={eqIndex}
                initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
                transition={{ duration: 0.2 }}
                className="font-mono text-2xl text-blue-100 tracking-widest text-center"
              >
                {equations[eqIndex]}
              </motion.div>
            </AnimatePresence>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-sm text-gray-500 font-mono tracking-widest uppercase"
          >
            Iniciando Secuencia...
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
