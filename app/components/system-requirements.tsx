import { Cpu, Zap, HardDrive, Monitor } from 'lucide-react';

interface SystemRequirementsProps {
  isMobile: boolean;
}

const requirements = {
  minimum: [
    { icon: Cpu, label: 'CPU', value: 'Intel Core i5-3570K / AMD FX-8310' },
    { icon: Zap, label: 'GPU', value: 'NVIDIA GTX 780 / AMD Radeon RX 470' },
    { icon: Monitor, label: 'RAM', value: '8 GB' },
    { icon: HardDrive, label: 'Storage', value: '70 GB SSD' },
  ],
  recommended: [
    { icon: Cpu, label: 'CPU', value: 'Intel Core i7-4790 / AMD Ryzen 3 3200G' },
    { icon: Zap, label: 'GPU', value: 'NVIDIA RTX 2060 / AMD Radeon RX 5700 XT' },
    { icon: Monitor, label: 'RAM', value: '12 GB' },
    { icon: HardDrive, label: 'Storage', value: '70 GB SSD' },
  ],
};

export function SystemRequirements({ isMobile }: SystemRequirementsProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';

  return (
    <section 
      className={`${padding}`}
      style={{ backgroundColor: 'var(--gs-bg)' }}
    >
      <div className={isMobile ? '' : 'max-w-[1200px] mx-auto'}>
        <h2 
          className={`${isMobile ? 'text-2xl' : 'text-4xl'} font-bold mb-4 text-center`}
          style={{ 
            fontFamily: 'var(--font-heading)',
            color: 'var(--gs-text-primary)'
          }}
        >
          Check Before You Buy
        </h2>

        <div className="flex justify-center mb-8">
          <span 
            className="px-4 py-2 rounded-full text-sm font-medium"
            style={{ 
              backgroundColor: 'rgba(0, 191, 255, 0.2)',
              color: 'var(--gs-neon-blue)',
              border: '1px solid var(--gs-neon-blue)',
              fontFamily: 'var(--font-body)'
            }}
          >
            Cyberpunk 2077
          </span>
        </div>

        <div className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-2'} gap-6`}>
          {/* Minimum Requirements */}
          <div 
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            <h3 
              className="text-xl font-bold mb-6"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--gs-text-primary)'
              }}
            >
              MINIMUM
            </h3>

            <div className="space-y-4">
              {requirements.minimum.map((req, idx) => {
                const Icon = req.icon;
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ 
                        backgroundColor: 'rgba(0, 191, 255, 0.2)',
                        boxShadow: '0 0 15px rgba(0, 191, 255, 0.2)'
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: 'var(--gs-neon-blue)' }} />
                    </div>
                    <div className="flex-1">
                      <p 
                        className="text-xs mb-1"
                        style={{ 
                          fontFamily: 'var(--font-body)',
                          color: 'var(--gs-text-muted)'
                        }}
                      >
                        {req.label}
                      </p>
                      <p 
                        className="text-sm font-medium"
                        style={{ 
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--gs-text-primary)'
                        }}
                      >
                        {req.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recommended Requirements */}
          <div 
            className="p-6 rounded-xl"
            style={{ 
              backgroundColor: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(12px)',
              border: '2px solid rgba(124, 58, 237, 0.5)',
              boxShadow: '0 0 30px rgba(124, 58, 237, 0.3), 0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            <h3 
              className="text-xl font-bold mb-6"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--gs-neon-purple)'
              }}
            >
              RECOMMENDED
            </h3>

            <div className="space-y-4">
              {requirements.recommended.map((req, idx) => {
                const Icon = req.icon;
                return (
                  <div key={idx} className="flex items-start gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ 
                        backgroundColor: 'rgba(124, 58, 237, 0.2)',
                        boxShadow: '0 0 15px rgba(124, 58, 237, 0.3)'
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: 'var(--gs-neon-purple)' }} />
                    </div>
                    <div className="flex-1">
                      <p 
                        className="text-xs mb-1"
                        style={{ 
                          fontFamily: 'var(--font-body)',
                          color: 'var(--gs-text-muted)'
                        }}
                      >
                        {req.label}
                      </p>
                      <p 
                        className="text-sm font-medium"
                        style={{ 
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--gs-text-primary)'
                        }}
                      >
                        {req.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
