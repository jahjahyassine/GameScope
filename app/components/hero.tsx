import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  isMobile: boolean;
}

const gameCovers = [
  'https://images.unsplash.com/photo-1661715328971-83cd2179df82?w=400',
  'https://images.unsplash.com/photo-1582339980338-c4adc193bd12?w=400',
  'https://images.unsplash.com/photo-1762441112136-4dfc6edf58e8?w=400',
  'https://images.unsplash.com/photo-1774060526585-19be7b4af255?w=400',
  'https://images.unsplash.com/photo-1718175900972-e8d5ea22ad11?w=400',
];

export function Hero({ isMobile }: HeroProps) {
  if (isMobile) {
    return (
      <section 
        className="relative px-4 py-16 overflow-hidden"
        style={{ backgroundColor: 'var(--gs-bg)' }}
      >
        {/* Floating game covers background */}
        <div className="absolute inset-0 opacity-10">
          {gameCovers.map((cover, idx) => (
            <div
              key={idx}
              className="absolute rounded-lg overflow-hidden"
              style={{
                width: '120px',
                height: '160px',
                left: `${(idx * 20) % 80}%`,
                top: `${(idx * 15) % 70}%`,
                transform: `rotate(${idx * 12 - 24}deg)`,
                filter: 'blur(2px)',
              }}
            >
              <ImageWithFallback src={cover} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 text-center">
          <h1 
            className="text-[28px] font-bold mb-4 leading-tight"
            style={{ 
              fontFamily: 'var(--font-heading)',
              color: 'var(--gs-text-primary)'
            }}
          >
            Never Overpay for a Game Again
          </h1>
          <p 
            className="text-sm mb-8"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-muted)'
            }}
          >
            Compare prices across all major game stores in real-time
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <button 
              className="w-full py-3 rounded-lg font-medium transition-all hover:scale-105"
              style={{ 
                backgroundColor: 'var(--gs-neon-blue)',
                color: 'var(--gs-bg)',
                fontFamily: 'var(--font-body)',
                boxShadow: '0 0 25px rgba(0, 191, 255, 0.6)'
              }}
            >
              Explore Games
            </button>
            <button 
              className="w-full py-3 rounded-lg font-medium transition-all hover:scale-105"
              style={{ 
                backgroundColor: 'transparent',
                border: '2px solid var(--gs-neon-purple)',
                color: 'var(--gs-neon-purple)',
                fontFamily: 'var(--font-body)',
                boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)'
              }}
            >
              View Deals
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 text-xs">
            <span 
              className="px-3 py-1.5 rounded-full"
              style={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                color: 'var(--gs-text-primary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              50K+ Games
            </span>
            <span className="text-[var(--gs-text-muted)]">·</span>
            <span 
              className="px-3 py-1.5 rounded-full"
              style={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                color: 'var(--gs-text-primary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              6 Stores
            </span>
            <span className="text-[var(--gs-text-muted)]">·</span>
            <span 
              className="px-3 py-1.5 rounded-full"
              style={{ 
                backgroundColor: 'rgba(30, 41, 59, 0.8)',
                color: 'var(--gs-text-primary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              Real-Time Prices
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section 
      className="relative px-8 py-24 overflow-hidden"
      style={{ backgroundColor: 'var(--gs-bg)' }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="relative z-10">
            <h1 
              className="text-[56px] font-bold mb-6 leading-tight"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--gs-text-primary)'
              }}
            >
              Never Overpay for a Game Again
            </h1>
            <p 
              className="text-lg mb-10"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-muted)'
              }}
            >
              Compare prices across all major game stores in real-time and never miss a deal
            </p>

            <div className="flex items-center gap-4 mb-10">
              <button 
                className="px-8 py-4 rounded-lg font-medium transition-all hover:scale-105"
                style={{ 
                  backgroundColor: 'var(--gs-neon-blue)',
                  color: 'var(--gs-bg)',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 0 30px rgba(0, 191, 255, 0.6)'
                }}
              >
                Explore Games
              </button>
              <button 
                className="px-8 py-4 rounded-lg font-medium transition-all hover:scale-105"
                style={{ 
                  backgroundColor: 'transparent',
                  border: '2px solid var(--gs-neon-purple)',
                  color: 'var(--gs-neon-purple)',
                  fontFamily: 'var(--font-body)',
                  boxShadow: '0 0 25px rgba(124, 58, 237, 0.4)'
                }}
              >
                View Deals
              </button>
            </div>

            <div className="flex items-center gap-4">
              <span 
                className="px-4 py-2 rounded-full"
                style={{ 
                  backgroundColor: 'rgba(30, 41, 59, 0.8)',
                  color: 'var(--gs-text-primary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                50K+ Games
              </span>
              <span className="text-[var(--gs-text-muted)]">·</span>
              <span 
                className="px-4 py-2 rounded-full"
                style={{ 
                  backgroundColor: 'rgba(30, 41, 59, 0.8)',
                  color: 'var(--gs-text-primary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                6 Stores
              </span>
              <span className="text-[var(--gs-text-muted)]">·</span>
              <span 
                className="px-4 py-2 rounded-full"
                style={{ 
                  backgroundColor: 'rgba(30, 41, 59, 0.8)',
                  color: 'var(--gs-text-primary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                Real-Time Prices
              </span>
            </div>
          </div>

          {/* Right: Floating game card mosaic */}
          <div className="relative h-[500px]">
            {gameCovers.map((cover, idx) => (
              <div
                key={idx}
                className="absolute rounded-xl overflow-hidden shadow-2xl transition-transform hover:scale-105"
                style={{
                  width: '200px',
                  height: '280px',
                  left: `${(idx % 2) * 50}%`,
                  top: `${Math.floor(idx / 2) * 30}%`,
                  transform: `rotate(${(idx % 2 === 0 ? 1 : -1) * (idx * 3)}deg)`,
                  opacity: 0.9,
                  border: '2px solid rgba(0, 191, 255, 0.2)',
                  boxShadow: '0 0 30px rgba(0, 191, 255, 0.3)',
                }}
              >
                <ImageWithFallback src={cover} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
