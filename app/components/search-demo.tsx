import { Search, Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SearchDemoProps {
  isMobile: boolean;
}

export function SearchDemo({ isMobile }: SearchDemoProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  const priceData = [
    { store: 'Steam', price: '$29.99', isBest: true },
    { store: 'Epic', price: '$59.99', isBest: false },
    { store: 'GOG', price: '$49.99', isBest: false },
    { store: 'GMG', price: '$39.99', isBest: false },
  ];

  return (
    <section 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-bg)' }}
    >
      <div className={isMobile ? '' : 'max-w-[1200px] mx-auto'}>
        <h2 
          className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold mb-8 text-center`}
          style={{ 
            fontFamily: 'var(--font-heading)',
            color: 'var(--gs-text-primary)'
          }}
        >
          Find Any Game
        </h2>

        {/* Search Bar */}
        <div 
          className="flex items-center gap-3 px-4 py-3 rounded-lg mb-8"
          style={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(12px)',
            border: '2px solid rgba(0, 191, 255, 0.3)',
            boxShadow: '0 0 20px rgba(0, 191, 255, 0.2)'
          }}
        >
          <Search className="w-5 h-5" style={{ color: 'var(--gs-neon-blue)' }} />
          <input 
            type="text" 
            placeholder="Search for a game..."
            defaultValue="Cyberpunk 2077"
            className="flex-1 bg-transparent border-none outline-none"
            style={{ 
              color: 'var(--gs-text-primary)',
              fontFamily: 'var(--font-body)'
            }}
          />
        </div>

        {/* Result Card */}
        <div 
          className={`rounded-xl overflow-hidden ${isMobile ? '' : 'flex'}`}
          style={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
          }}
        >
          {/* Cover Art */}
          <div className={isMobile ? 'w-full h-48' : 'w-64 h-auto'}>
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1661715328971-83cd2179df82?w=400" 
              alt="Cyberpunk 2077"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Game Details */}
          <div className="flex-1 p-6">
            <h3 
              className="text-2xl font-bold mb-3"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--gs-text-primary)'
              }}
            >
              Cyberpunk 2077
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <span 
                className="px-3 py-1 rounded-full text-xs"
                style={{ 
                  backgroundColor: 'rgba(124, 58, 237, 0.3)',
                  color: 'var(--gs-neon-purple)',
                  border: '1px solid var(--gs-neon-purple)'
                }}
              >
                RPG
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.3)',
                  color: 'var(--gs-neon-blue)',
                  border: '1px solid var(--gs-neon-blue)'
                }}
              >
                Open World
              </span>
              <span 
                className="px-3 py-1 rounded-full text-xs"
                style={{ 
                  backgroundColor: 'rgba(249, 115, 22, 0.3)',
                  color: 'var(--gs-neon-orange)',
                  border: '1px solid var(--gs-neon-orange)'
                }}
              >
                Sci-Fi
              </span>
            </div>

            <p 
              className="text-sm mb-6"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-muted)'
              }}
            >
              An open-world, action-adventure RPG set in the dark future of Night City
            </p>

            {/* Price Comparison */}
            <div className="space-y-3">
              <h4 
                className="font-bold mb-3"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-primary)'
                }}
              >
                Price Comparison
              </h4>
              
              {isMobile ? (
                // Mobile: Stacked
                <div className="space-y-2">
                  {priceData.map((item, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-lg"
                      style={{
                        backgroundColor: item.isBest 
                          ? 'rgba(34, 197, 94, 0.15)'
                          : 'rgba(15, 23, 42, 0.6)',
                        border: item.isBest 
                          ? '1px solid var(--gs-neon-green)'
                          : '1px solid rgba(148, 163, 184, 0.1)',
                      }}
                    >
                      <span 
                        className="font-medium"
                        style={{ 
                          fontFamily: 'var(--font-body)',
                          color: 'var(--gs-text-primary)'
                        }}
                      >
                        {item.store}
                      </span>
                      <div className="flex items-center gap-3">
                        <span 
                          className="font-bold"
                          style={{ 
                            fontFamily: 'var(--font-mono)',
                            color: item.isBest ? 'var(--gs-neon-green)' : 'var(--gs-text-primary)'
                          }}
                        >
                          {item.price}
                        </span>
                        {item.isBest && (
                          <span 
                            className="px-2 py-1 rounded-full text-xs font-bold"
                            style={{ 
                              backgroundColor: 'var(--gs-neon-green)',
                              color: 'var(--gs-bg)'
                            }}
                          >
                            BEST PRICE
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // Desktop: Table
                <div 
                  className="rounded-lg overflow-hidden"
                  style={{ 
                    border: '1px solid rgba(148, 163, 184, 0.1)'
                  }}
                >
                  <table className="w-full">
                    <thead>
                      <tr 
                        style={{ 
                          backgroundColor: 'rgba(15, 23, 42, 0.8)',
                          borderBottom: '1px solid rgba(148, 163, 184, 0.1)'
                        }}
                      >
                        <th 
                          className="text-left p-3"
                          style={{ 
                            fontFamily: 'var(--font-body)',
                            color: 'var(--gs-text-muted)',
                            fontWeight: 600
                          }}
                        >
                          Store
                        </th>
                        <th 
                          className="text-right p-3"
                          style={{ 
                            fontFamily: 'var(--font-body)',
                            color: 'var(--gs-text-muted)',
                            fontWeight: 600
                          }}
                        >
                          Price
                        </th>
                        <th className="p-3"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {priceData.map((item, idx) => (
                        <tr 
                          key={idx}
                          style={{
                            backgroundColor: item.isBest 
                              ? 'rgba(34, 197, 94, 0.15)'
                              : 'rgba(30, 41, 59, 0.4)',
                            borderBottom: idx < priceData.length - 1 
                              ? '1px solid rgba(148, 163, 184, 0.1)' 
                              : 'none',
                          }}
                        >
                          <td 
                            className="p-3 font-medium"
                            style={{ 
                              fontFamily: 'var(--font-body)',
                              color: 'var(--gs-text-primary)'
                            }}
                          >
                            {item.store}
                          </td>
                          <td 
                            className="p-3 text-right font-bold"
                            style={{ 
                              fontFamily: 'var(--font-mono)',
                              color: item.isBest ? 'var(--gs-neon-green)' : 'var(--gs-text-primary)'
                            }}
                          >
                            {item.price}
                          </td>
                          <td className="p-3 text-right">
                            {item.isBest && (
                              <span 
                                className="px-3 py-1 rounded-full text-xs font-bold"
                                style={{ 
                                  backgroundColor: 'var(--gs-neon-green)',
                                  color: 'var(--gs-bg)'
                                }}
                              >
                                BEST PRICE
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
