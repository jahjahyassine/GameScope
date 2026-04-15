import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface DealsProps {
  isMobile: boolean;
}

const deals = [
  {
    title: 'Cyberpunk 2077',
    cover: 'https://images.unsplash.com/photo-1661715328971-83cd2179df82?w=400',
    originalPrice: '$59.99',
    newPrice: '$14.99',
    discount: 75,
  },
  {
    title: 'Medieval Fantasy',
    cover: 'https://images.unsplash.com/photo-1765606290905-b9d377ea4d5e?w=400',
    originalPrice: '$49.99',
    newPrice: '$19.99',
    discount: 60,
  },
  {
    title: 'Racing Legends',
    cover: 'https://images.unsplash.com/photo-1759926953901-468ce451805a?w=400',
    originalPrice: '$39.99',
    newPrice: '$27.99',
    discount: 30,
  },
  {
    title: 'Combat Zone',
    cover: 'https://images.unsplash.com/photo-1704898504521-fc7b2f4b4349?w=400',
    originalPrice: '$29.99',
    newPrice: '$8.99',
    discount: 70,
  },
];

export function Deals({ isMobile }: DealsProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  const getDiscountColor = (discount: number) => {
    if (discount < 30) return 'var(--gs-neon-green)';
    if (discount <= 60) return '#EAB308'; // Yellow
    return 'var(--gs-neon-orange)';
  };

  return (
    <section 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-surface)' }}
    >
      <div className={isMobile ? '' : 'max-w-[1200px] mx-auto'}>
        <h2 
          className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold mb-8 text-center`}
          style={{ 
            fontFamily: 'var(--font-heading)',
            color: 'var(--gs-text-primary)'
          }}
        >
          🔥 Live Deals
        </h2>

        <div className="relative">
          {/* Navigation arrows (desktop only) */}
          {!isMobile && (
            <>
              <button 
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.2)',
                  border: '2px solid var(--gs-neon-blue)',
                  color: 'var(--gs-neon-blue)',
                  boxShadow: '0 0 20px rgba(0, 191, 255, 0.4)'
                }}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button 
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.2)',
                  border: '2px solid var(--gs-neon-blue)',
                  color: 'var(--gs-neon-blue)',
                  boxShadow: '0 0 20px rgba(0, 191, 255, 0.4)'
                }}
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Deals grid */}
          <div 
            className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-4'} gap-6`}
            style={isMobile ? {
              display: 'grid',
              gridAutoFlow: 'column',
              gridAutoColumns: 'calc(100% - 50px)',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              gap: '1rem',
              paddingBottom: '1rem',
            } : {}}
          >
            {deals.map((deal, idx) => {
              const isHovered = hoveredIndex === idx;
              
              return (
                <div
                  key={idx}
                  className="rounded-xl overflow-hidden transition-all cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(30, 41, 59, 0.6)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    boxShadow: isHovered 
                      ? '0 8px 32px rgba(0, 191, 255, 0.4), 0 0 30px rgba(0, 191, 255, 0.2)'
                      : '0 4px 20px rgba(0, 0, 0, 0.4)',
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    scrollSnapAlign: isMobile ? 'start' : undefined,
                  }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(0)}
                >
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <ImageWithFallback 
                      src={deal.cover} 
                      alt={deal.title}
                      className="w-full h-full object-cover"
                    />
                    {/* Discount badge */}
                    <div 
                      className="absolute top-3 right-3 px-3 py-1.5 rounded-full font-bold text-sm"
                      style={{ 
                        backgroundColor: getDiscountColor(deal.discount),
                        color: 'var(--gs-bg)',
                        boxShadow: `0 0 20px ${getDiscountColor(deal.discount)}80`,
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      -{deal.discount}%
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 
                      className="font-bold mb-3"
                      style={{ 
                        fontFamily: 'var(--font-body)',
                        color: 'var(--gs-text-primary)'
                      }}
                    >
                      {deal.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span 
                        className="text-sm line-through"
                        style={{ 
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--gs-text-muted)'
                        }}
                      >
                        {deal.originalPrice}
                      </span>
                      <span 
                        className="text-xl font-bold"
                        style={{ 
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--gs-neon-orange)'
                        }}
                      >
                        {deal.newPrice}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
