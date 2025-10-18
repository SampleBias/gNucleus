import React from 'react';
import { motion } from 'framer-motion';
import { useDnaStore, DnaComponentId } from '@/store/dna-store';
import { cn } from '@/lib/utils';
interface DnaPartProps {
  id: DnaComponentId;
  children: React.ReactNode;
  className?: string;
}
const DnaPart: React.FC<DnaPartProps> = ({ id, children, className }) => {
  const hoveredComponentId = useDnaStore((s) => s.hoveredComponentId);
  const selectedComponentId = useDnaStore((s) => s.selectedComponentId);
  const setHoveredComponentId = useDnaStore((s) => s.setHoveredComponentId);
  const toggleSelectedComponentId = useDnaStore((s) => s.toggleSelectedComponentId);
  const isHovered = hoveredComponentId === id;
  const isSelected = selectedComponentId === id;
  return (
    <motion.g
      id={id}
      className={cn("cursor-pointer transition-all duration-200 ease-in-out", className)}
      onPointerEnter={(e) => { e.stopPropagation(); setHoveredComponentId(id); }}
      onPointerLeave={(e) => { e.stopPropagation(); setHoveredComponentId(null); }}
      onTap={(e) => { e.stopPropagation(); toggleSelectedComponentId(id); }}
      animate={{
        scale: isSelected ? 1.1 : isHovered ? 1.05 : 1,
        filter: isSelected ? 'drop-shadow(0 0 10px hsl(var(--primary)))' : isHovered ? 'drop-shadow(0 0 5px hsl(var(--primary) / 0.5))' : 'none',
      }}
      style={{ transformOrigin: 'center' }}
      aria-label={`DNA Component: ${id}`}
    >
      {children}
    </motion.g>
  );
};
export function InteractiveDnaModel() {
  return (
    <motion.div
      className="w-full h-full flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
    >
      <svg viewBox="0 0 200 600" className="max-w-full max-h-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="backbone-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className="stop-color-dna-backbone" />
            <stop offset="100%" className="stop-color-dna-backbone/80" />
          </linearGradient>
        </defs>
        {/* Backbones */}
        <DnaPart id="phosphate-backbone">
          <DnaPart id="deoxyribose-sugar">
            <path d="M 50,20 C 150,120 150,180 50,280 C -50,380 -50,420 50,580" stroke="url(#backbone-gradient)" strokeWidth="10" fill="none" />
            <path d="M 150,20 C 50,120 50,180 150,280 C 250,380 250,420 150,580" stroke="url(#backbone-gradient)" strokeWidth="10" fill="none" />
          </DnaPart>
        </DnaPart>
        {/* Rungs (Base Pairs) */}
        {[...Array(10)].map((_, i) => {
          const y = 60 + i * 52;
          const x1 = 50 + 50 * Math.sin(y / 50);
          const x2 = 150 - 50 * Math.sin(y / 50);
          const isGC = i % 3 === 0;
          const base1 = isGC ? 'guanine' : 'adenine';
          const base2 = isGC ? 'cytosine' : 'thymine';
          const pairId = isGC ? 'base-pair-gc' : 'base-pair-at';
          return (
            <g key={i}>
              <DnaPart id="hydrogen-bonds">
                <line x1={x1 + 10} y1={y} x2={x2 - 10} y2={y} stroke="hsl(var(--muted-foreground))" strokeWidth="2" strokeDasharray="2 2" />
              </DnaPart>
              <DnaPart id={pairId}>
                <DnaPart id={base1}>
                  <rect x={x1 - 10} y={y - 10} width="20" height="20" rx="4" className={cn({ 'fill-dna-guanine': isGC, 'fill-dna-adenine': !isGC })} />
                </DnaPart>
                <DnaPart id={base2}>
                  <rect x={x2 - 10} y={y - 10} width="20" height="20" rx="4" className={cn({ 'fill-dna-cytosine': isGC, 'fill-dna-thymine': !isGC })} />
                </DnaPart>
              </DnaPart>
            </g>
          );
        })}
      </svg>
    </motion.div>
  );
}