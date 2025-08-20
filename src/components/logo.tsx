'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Logo() {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setExpanded(true);
    }, 1000); // Delay 1 detik sebelum animasi

    return () => clearTimeout(timeout);
  }, []);

  return (
    <motion.div
      className="text-white text-2xl md:text-3xl font-bold"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.span
        initial={{ width: 0 }}
        animate={{ width: expanded ? "auto" : "2rem" }}
        className="overflow-hidden inline-block"
        transition={{ duration: 1 }}
      >
        {expanded ? 'John Maxta' : 'JM'}
      </motion.span>
    </motion.div>
  );
}
