import { TrendingDown, LineChart, Cpu, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface FeatureCardsProps {
  isMobile: boolean;
}

const features = [
  {
    icon: TrendingDown,
    title: 'Price Comparison',
    description: 'Compare prices across Steam, Epic, GOG, and more instantly',
    color: 'var(--gs-neon-blue)',
  },
  {
    icon: LineChart,
    title: 'Price History',
    description: 'Track price changes and predict the best time to buy',
    color: 'var(--gs-neon-purple)',
  },
  {
    icon: Cpu,
    title: 'System Requirements',
    description: 'Check if your PC can run any game before purchasing',
    color: 'var(--gs-neon-orange)',
  },
  {
    icon: Sparkles,
    title: 'Smart Recommendations',
    description: 'Get personalized game suggestions based on your preferences',
    color: 'var(--gs-neon-green)',
  },
];

export function FeatureCards({ isMobile }: FeatureCardsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(1); // Show hover state on second card

  const gridClass = isMobile ? 'grid-cols-1' : 'grid-cols-2';
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  return (
    <section 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-surface)' }}
    >
      <div className={isMobile ? '' : 'max-w-[1200px] mx-auto'}>
        <div className={`grid ${gridClass} gap-6`}>
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            const isHovered = hoveredIndex === idx;
            
            return (
              <div
                key={idx}
                className="p-6 rounded-xl transition-all cursor-pointer"
                style={{
                  backgroundColor: 'rgba(30, 41, 59, 0.6)',
                  backdropFilter: 'blur(12px)',
                  border: isHovered 
                    ? `2px solid ${feature.color}`
                    : '1px solid rgba(148, 163, 184, 0.1)',
                  boxShadow: isHovered
                    ? `0 0 30px ${feature.color}40, inset 0 0 20px ${feature.color}20`
                    : '0 4px 20px rgba(0, 0, 0, 0.3)',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(1)}
              >
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{
                    backgroundColor: `${feature.color}20`,
                    boxShadow: `0 0 20px ${feature.color}30`,
                  }}
                >
                  <Icon 
                    className="w-6 h-6" 
                    style={{ color: feature.color }}
                  />
                </div>
                <h3 
                  className="text-lg font-bold mb-2"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-primary)'
                  }}
                >
                  {feature.title}
                </h3>
                <p 
                  className="text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
