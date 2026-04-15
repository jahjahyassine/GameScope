import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RecommendationsProps {
  isMobile: boolean;
}

const games = [
  {
    title: 'Doom Eternal',
    cover: 'https://images.unsplash.com/photo-1718175900972-e8d5ea22ad11?w=400',
    genre: 'Action',
    rating: 5,
    price: '$19.99',
  },
  {
    title: 'Elden Ring',
    cover: 'https://images.unsplash.com/photo-1774060526585-19be7b4af255?w=400',
    genre: 'RPG',
    rating: 5,
    price: '$39.99',
  },
  {
    title: 'Devil May Cry 5',
    cover: 'https://images.unsplash.com/photo-1762217235227-68f0f5c72747?w=400',
    genre: 'Action',
    rating: 4,
    price: '$14.99',
  },
  {
    title: 'Armored Core VI',
    cover: 'https://images.unsplash.com/photo-1580045235733-0bc45cd279ce?w=400',
    genre: 'Action',
    rating: 5,
    price: '$49.99',
  },
];

export function Recommendations({ isMobile }: RecommendationsProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  return (
    <section 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-bg)' }}
    >
      <div className={isMobile ? '' : 'max-w-[1200px] mx-auto'}>
        <div className="mb-8">
          <h2 
            className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold mb-2 text-center`}
            style={{ 
              fontFamily: 'var(--font-heading)',
              color: 'var(--gs-text-primary)'
            }}
          >
            Recommended For You
          </h2>
          <p 
            className="text-sm text-center"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-muted)'
            }}
          >
            Based on: <span style={{ color: 'var(--gs-neon-blue)' }}>Action Game Fan</span>
          </p>
        </div>

        <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-4'} gap-6`}>
          {games.map((game, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden transition-all hover:scale-105 cursor-pointer"
              style={{
                backgroundColor: 'rgba(30, 41, 59, 0.6)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)',
              }}
            >
              <div className="aspect-[3/4] overflow-hidden">
                <ImageWithFallback 
                  src={game.cover} 
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform hover:scale-110"
                />
              </div>
              <div className="p-4">
                <h3 
                  className="font-bold mb-2"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-primary)'
                  }}
                >
                  {game.title}
                </h3>
                <div className="flex items-center justify-between mb-3">
                  <span 
                    className="px-2 py-1 rounded-full text-xs"
                    style={{ 
                      backgroundColor: 'rgba(249, 115, 22, 0.2)',
                      color: 'var(--gs-neon-orange)',
                      border: '1px solid var(--gs-neon-orange)',
                      fontFamily: 'var(--font-body)'
                    }}
                  >
                    {game.genre}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3"
                        style={{ 
                          fill: i < game.rating ? 'var(--gs-neon-orange)' : 'transparent',
                          color: i < game.rating ? 'var(--gs-neon-orange)' : 'var(--gs-text-muted)'
                        }}
                      />
                    ))}
                  </div>
                </div>
                <p 
                  className="text-lg font-bold"
                  style={{ 
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--gs-neon-blue)'
                  }}
                >
                  {game.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
