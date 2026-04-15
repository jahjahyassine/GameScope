import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { Lightbulb } from 'lucide-react';

interface PriceHistoryProps {
  isMobile: boolean;
}

const data = [
  { month: 'Jan', price: 59.99 },
  { month: 'Feb', price: 59.99 },
  { month: 'Mar', price: 59.99 },
  { month: 'Apr', price: 59.99 },
  { month: 'May', price: 59.99 },
  { month: 'Jun', price: 16.79 }, // Summer Sale
  { month: 'Jul', price: 59.99 },
  { month: 'Aug', price: 59.99 },
  { month: 'Sep', price: 59.99 },
  { month: 'Oct', price: 59.99 },
  { month: 'Nov', price: 59.99 },
  { month: 'Dec', price: 14.99 }, // Winter Sale
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div 
        className="p-3 rounded-lg"
        style={{
          backgroundColor: 'rgba(13, 17, 23, 0.95)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(0, 191, 255, 0.3)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        <p 
          className="text-sm mb-1"
          style={{ 
            fontFamily: 'var(--font-body)',
            color: 'var(--gs-text-muted)'
          }}
        >
          {payload[0].payload.month}
        </p>
        <p 
          className="text-lg font-bold"
          style={{ 
            fontFamily: 'var(--font-mono)',
            color: 'var(--gs-neon-blue)'
          }}
        >
          ${payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

export function PriceHistory({ isMobile }: PriceHistoryProps) {
  const padding = isMobile ? 'px-4 py-12' : 'px-8 py-16';
  const chartHeight = isMobile ? 300 : 400;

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
          Track Price Over Time
        </h2>

        <div 
          className="p-6 rounded-xl"
          style={{ 
            backgroundColor: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
          }}
        >
          <h3 
            className="text-lg font-bold mb-6"
            style={{ 
              fontFamily: 'var(--font-body)',
              color: 'var(--gs-text-primary)'
            }}
          >
            Cyberpunk 2077 - Price History
          </h3>

          <ResponsiveContainer width="100%" height={chartHeight}>
            <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00BFFF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="rgba(148, 163, 184, 0.1)" 
                vertical={false}
              />
              <XAxis 
                dataKey="month" 
                stroke="#94A3B8"
                style={{ fontFamily: 'var(--font-body)', fontSize: '12px' }}
              />
              <YAxis 
                stroke="#94A3B8"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '12px' }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {/* Vertical lines for sale events */}
              <ReferenceLine 
                x="Jun" 
                stroke="#00BFFF" 
                strokeDasharray="3 3"
                label={{ 
                  value: 'Summer Sale', 
                  position: 'top',
                  fill: '#00BFFF',
                  fontSize: 10,
                  fontFamily: 'var(--font-body)'
                }}
              />
              <ReferenceLine 
                x="Dec" 
                stroke="#00BFFF" 
                strokeDasharray="3 3"
                label={{ 
                  value: 'Winter Sale', 
                  position: 'top',
                  fill: '#00BFFF',
                  fontSize: 10,
                  fontFamily: 'var(--font-body)'
                }}
              />
              
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#00BFFF" 
                strokeWidth={3}
                fill="url(#colorPrice)"
                dot={{ 
                  fill: '#00BFFF', 
                  strokeWidth: 2, 
                  r: 4,
                  stroke: '#0D1117'
                }}
                activeDot={{ 
                  r: 6, 
                  fill: '#00BFFF',
                  stroke: '#0D1117',
                  strokeWidth: 2,
                  filter: 'drop-shadow(0 0 8px #00BFFF)'
                }}
              />
            </LineChart>
          </ResponsiveContainer>

          <div 
            className="mt-6 flex items-start gap-3 p-4 rounded-lg"
            style={{ 
              backgroundColor: 'rgba(0, 191, 255, 0.1)',
              border: '1px solid rgba(0, 191, 255, 0.3)'
            }}
          >
            <Lightbulb 
              className="w-5 h-5 flex-shrink-0 mt-0.5" 
              style={{ color: 'var(--gs-neon-blue)' }}
            />
            <div>
              <p 
                className="text-sm font-medium"
                style={{ 
                  fontFamily: 'var(--font-body)',
                  color: 'var(--gs-text-primary)'
                }}
              >
                Best time to buy: <span style={{ color: 'var(--gs-neon-blue)' }}>Winter Sale</span> (avg -72%)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
