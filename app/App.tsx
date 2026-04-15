import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { FeatureCards } from './components/feature-cards';
import { SearchDemo } from './components/search-demo';
import { PriceHistory } from './components/price-history';
import { SystemRequirements } from './components/system-requirements';
import { Categories } from './components/categories';
import { Recommendations } from './components/recommendations';
import { Deals } from './components/deals';
import { Footer } from './components/footer';

export default function App() {
  const [isMobile, setIsMobile] = useState(true);

  return (
    <div 
      className="min-h-screen"
      style={{ 
        backgroundColor: 'var(--gs-bg)',
        fontFamily: 'var(--font-body)'
      }}
    >
      {/* View Switcher - Fixed at top */}
      <div 
        className="fixed top-4 right-4 z-50 flex items-center gap-2 p-2 rounded-lg"
        style={{ 
          backgroundColor: 'rgba(13, 17, 23, 0.95)',
          backdropFilter: 'blur(12px)',
          border: '2px solid rgba(0, 191, 255, 0.3)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        <button
          onClick={() => setIsMobile(true)}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all`}
          style={{
            backgroundColor: isMobile ? 'var(--gs-neon-blue)' : 'transparent',
            color: isMobile ? 'var(--gs-bg)' : 'var(--gs-text-primary)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '14px',
            border: isMobile ? 'none' : '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <Smartphone className="w-4 h-4" />
          <span>Mobile</span>
          <span 
            className="text-xs"
            style={{ 
              opacity: 0.7,
              fontFamily: 'var(--font-mono)'
            }}
          >
            375px
          </span>
        </button>
        <button
          onClick={() => setIsMobile(false)}
          className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all`}
          style={{
            backgroundColor: !isMobile ? 'var(--gs-neon-blue)' : 'transparent',
            color: !isMobile ? 'var(--gs-bg)' : 'var(--gs-text-primary)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '14px',
            border: !isMobile ? 'none' : '1px solid rgba(148, 163, 184, 0.2)',
          }}
        >
          <Monitor className="w-4 h-4" />
          <span>Desktop</span>
          <span 
            className="text-xs"
            style={{ 
              opacity: 0.7,
              fontFamily: 'var(--font-mono)'
            }}
          >
            1440px
          </span>
        </button>
      </div>

      {/* Main Content Container */}
      <div 
        className="mx-auto transition-all duration-300"
        style={{
          width: isMobile ? '375px' : '100%',
          maxWidth: isMobile ? '375px' : '100%',
          boxShadow: isMobile ? '0 0 50px rgba(0, 191, 255, 0.2)' : 'none',
        }}
      >
        <Navbar isMobile={isMobile} />
        <Hero isMobile={isMobile} />
        <FeatureCards isMobile={isMobile} />
        <SearchDemo isMobile={isMobile} />
        <PriceHistory isMobile={isMobile} />
        <SystemRequirements isMobile={isMobile} />
        <Categories isMobile={isMobile} />
        <Recommendations isMobile={isMobile} />
        <Deals isMobile={isMobile} />
        <Footer isMobile={isMobile} />
      </div>
    </div>
  );
}
