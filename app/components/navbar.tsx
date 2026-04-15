import { Menu, Search } from 'lucide-react';

interface NavbarProps {
  isMobile: boolean;
}

export function Navbar({ isMobile }: NavbarProps) {
  if (isMobile) {
    return (
      <nav className="sticky top-0 z-50 w-full px-4 py-4" style={{ 
        backgroundColor: 'var(--gs-bg)', 
        backdropFilter: 'blur(12px)' 
      }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="flex items-center justify-center w-8 h-8 rounded-lg font-bold text-sm"
              style={{ 
                backgroundColor: 'var(--gs-neon-blue)',
                color: 'var(--gs-bg)',
                fontFamily: 'var(--font-heading)',
                boxShadow: '0 0 20px rgba(0, 191, 255, 0.5)'
              }}
            >
              GS
            </div>
            <span 
              className="text-lg font-bold"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--gs-text-primary)'
              }}
            >
              GameScope
            </span>
          </div>
          <button 
            className="p-2"
            style={{ color: 'var(--gs-neon-blue)' }}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full px-8 py-4" style={{ 
      backgroundColor: 'var(--gs-bg)', 
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(0, 191, 255, 0.1)'
    }}>
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="flex items-center justify-center w-10 h-10 rounded-lg font-bold"
            style={{ 
              backgroundColor: 'var(--gs-neon-blue)',
              color: 'var(--gs-bg)',
              fontFamily: 'var(--font-heading)',
              boxShadow: '0 0 20px rgba(0, 191, 255, 0.5)'
            }}
          >
            GS
          </div>
          <span 
            className="text-xl font-bold"
            style={{ 
              fontFamily: 'var(--font-heading)',
              color: 'var(--gs-text-primary)'
            }}
          >
            GameScope
          </span>
        </div>

        <div 
          className="flex items-center gap-8"
          style={{ 
            fontFamily: 'var(--font-body)',
            color: 'var(--gs-text-primary)'
          }}
        >
          <a href="#" className="hover:opacity-80 transition-opacity">Deals</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Price Tracker</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Categories</a>
          <a href="#" className="hover:opacity-80 transition-opacity">Recommendations</a>
        </div>

        <div className="flex items-center gap-4">
          <div 
            className="flex items-center gap-2 px-4 py-2 rounded-lg"
            style={{ 
              backgroundColor: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(0, 191, 255, 0.2)'
            }}
          >
            <Search className="w-4 h-4" style={{ color: 'var(--gs-text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search games..."
              className="bg-transparent border-none outline-none"
              style={{ 
                color: 'var(--gs-text-primary)',
                fontFamily: 'var(--font-body)'
              }}
            />
          </div>
          <button 
            className="px-6 py-2 rounded-lg font-medium transition-all hover:scale-105"
            style={{ 
              backgroundColor: 'transparent',
              border: '2px solid var(--gs-neon-blue)',
              color: 'var(--gs-neon-blue)',
              boxShadow: '0 0 15px rgba(0, 191, 255, 0.3)'
            }}
          >
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}
