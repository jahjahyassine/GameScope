interface CategoriesProps {
  isMobile: boolean;
}

const categories = [
  { name: 'Action', emoji: '⚔️', gradient: 'linear-gradient(135deg, #F97316 0%, #DC2626 100%)' },
  { name: 'RPG', emoji: '🎭', gradient: 'linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)' },
  { name: 'Sci-Fi', emoji: '🚀', gradient: 'linear-gradient(135deg, #00BFFF 0%, #0284C7 100%)' },
  { name: 'Strategy', emoji: '♟️', gradient: 'linear-gradient(135deg, #22C55E 0%, #15803D 100%)' },
  { name: 'Horror', emoji: '👻', gradient: 'linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%)' },
  { name: 'Open World', emoji: '🗺️', gradient: 'linear-gradient(135deg, #F59E0B 0%, #92400E 100%)' },
  { name: 'Multiplayer', emoji: '👥', gradient: 'linear-gradient(135deg, #EC4899 0%, #9F1239 100%)' },
  { name: 'Indie', emoji: '✨', gradient: 'linear-gradient(135deg, #A855F7 0%, #6B21A8 100%)' },
];

export function Categories({ isMobile }: CategoriesProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';
  const gridClass = isMobile ? 'grid-cols-2' : 'grid-cols-4';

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
          Browse by Genre
        </h2>

        <div className={`grid ${gridClass} gap-4`}>
          {categories.map((category, idx) => (
            <div
              key={idx}
              className={`${isMobile ? 'p-6' : 'p-8'} rounded-xl cursor-pointer transition-all hover:scale-105 flex flex-col items-center justify-center text-center`}
              style={{
                background: category.gradient,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div className={`${isMobile ? 'text-4xl' : 'text-5xl'} mb-3`}>
                {category.emoji}
              </div>
              <h3 
                className={`${isMobile ? 'text-base' : 'text-lg'} font-bold`}
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: '#FFFFFF',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.5)'
                }}
              >
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
