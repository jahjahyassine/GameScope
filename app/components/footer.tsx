import { Twitter, Github, MessageCircle } from 'lucide-react';

interface FooterProps {
  isMobile: boolean;
}

export function Footer({ isMobile }: FooterProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  if (isMobile) {
    return (
      <footer 
        className={`${padding}`}
        style={{ backgroundColor: 'var(--gs-surface)' }}
      >
        <div className="text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-4">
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

          <p 
            className="text-sm mb-8"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-muted)'
            }}
          >
            Your gaming price companion
          </p>

          {/* Links */}
          <div className="space-y-6 mb-8">
            <div className="space-y-2">
              <h4 
                className="font-bold text-sm mb-3"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-primary)'
                }}
              >
                About
              </h4>
              <div className="space-y-2">
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  Our Story
                </a>
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  Team
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <h4 
                className="font-bold text-sm mb-3"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-primary)'
                }}
              >
                Features
              </h4>
              <div className="space-y-2">
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  Price Tracker
                </a>
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  API
                </a>
              </div>
            </div>

            <div className="space-y-2">
              <h4 
                className="font-bold text-sm mb-3"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-primary)'
                }}
              >
                Contact
              </h4>
              <div className="space-y-2">
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  Support
                </a>
                <a 
                  href="#" 
                  className="block text-sm"
                  style={{ 
                    fontFamily: 'var(--font-body)',
                    color: 'var(--gs-text-muted)'
                  }}
                >
                  FAQ
                </a>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ 
                backgroundColor: 'rgba(0, 191, 255, 0.2)',
                border: '1px solid var(--gs-neon-blue)',
                color: 'var(--gs-neon-blue)'
              }}
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ 
                backgroundColor: 'rgba(0, 191, 255, 0.2)',
                border: '1px solid var(--gs-neon-blue)',
                color: 'var(--gs-neon-blue)'
              }}
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <a 
              href="#" 
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ 
                backgroundColor: 'rgba(0, 191, 255, 0.2)',
                border: '1px solid var(--gs-neon-blue)',
                color: 'var(--gs-neon-blue)'
              }}
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <p 
            className="text-xs"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-muted)'
            }}
          >
            © 2026 GameScope. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-surface)' }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Logo + Tagline */}
          <div>
            <div className="flex items-center gap-2 mb-4">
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
            <p 
              className="text-sm"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-muted)'
              }}
            >
              Your gaming price companion
            </p>
          </div>

          {/* About */}
          <div>
            <h4 
              className="font-bold mb-4"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-primary)'
              }}
            >
              About
            </h4>
            <div className="space-y-3">
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Our Story
              </a>
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Team
              </a>
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Careers
              </a>
            </div>
          </div>

          {/* Features */}
          <div>
            <h4 
              className="font-bold mb-4"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-primary)'
              }}
            >
              Features
            </h4>
            <div className="space-y-3">
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Price Tracker
              </a>
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Recommendations
              </a>
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                API
              </a>
            </div>
          </div>

          {/* Contact + Socials */}
          <div>
            <h4 
              className="font-bold mb-4"
              style={{ 
                fontFamily: 'var(--font-body)',
                color: 'var(--gs-text-primary)'
              }}
            >
              Contact
            </h4>
            <div className="space-y-3 mb-6">
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                Support
              </a>
              <a 
                href="#" 
                className="block text-sm hover:opacity-70 transition-opacity"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-muted)'
                }}
              >
                FAQ
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.2)',
                  border: '1px solid var(--gs-neon-blue)',
                  color: 'var(--gs-neon-blue)'
                }}
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.2)',
                  border: '1px solid var(--gs-neon-blue)',
                  color: 'var(--gs-neon-blue)'
                }}
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ 
                  backgroundColor: 'rgba(0, 191, 255, 0.2)',
                  border: '1px solid var(--gs-neon-blue)',
                  color: 'var(--gs-neon-blue)'
                }}
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div 
          className="pt-8 text-center"
          style={{ 
            borderTop: '1px solid rgba(148, 163, 184, 0.1)'
          }}
        >
          <p 
            className="text-sm"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-muted)'
            }}
          >
            © 2026 GameScope. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
