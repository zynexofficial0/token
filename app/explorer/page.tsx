'use client';

import Link from 'next/link';
import { useState } from 'react';
import AdvancedCharts from '@/components/AdvancedCharts';
import { Search, TrendingUp, BarChart3 } from 'lucide-react';

const ExplorerPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const tokens = [
    { symbol: 'BTC', name: 'Bitcoin', price: 45230, change: 2.3, volume: '28.5B' },
    { symbol: 'ETH', name: 'Ethereum', price: 2450, change: 1.8, volume: '15.2B' },
    { symbol: 'SOL', name: 'Solana', price: 115, change: 5.2, volume: '2.1B' },
    { symbol: 'XRP', name: 'Ripple', price: 2.52, change: 3.1, volume: '1.8B' },
    { symbol: 'ADA', name: 'Cardano', price: 0.98, change: 1.5, volume: '1.2B' },
    { symbol: 'AVAX', name: 'Avalanche', price: 38.50, change: 4.2, volume: '890M' },
  ];

  const filteredTokens = tokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
      token.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Explorer</div>
          <h1>Deep market research tools</h1>
          <p>
            Explore standardized token metrics, on-chain indicators, and market fundamentals across all major blockchain networks.
            Compare assets, analyze trends, and access institutional-grade research data.
          </p>
          <div className="hero-actions">
            <Link href="/" className="primary-btn">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Live Markets</span>
          <h2>Token Explorer</h2>
          <p>Search and compare thousands of tokens with real-time market data and on-chain metrics.</p>
        </div>

        <div className="explorer-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by token name or symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="tokens-grid">
          {filteredTokens.map((token) => (
            <div key={token.symbol} className="token-card">
              <div className="token-header">
                <div className="token-info">
                  <strong>{token.symbol}</strong>
                  <span>{token.name}</span>
                </div>
                <div className={`token-change ${token.change >= 0 ? 'positive' : 'negative'}`}>
                  {token.change >= 0 ? '↑' : '↓'} {Math.abs(token.change)}%
                </div>
              </div>
              <div className="token-price">
                ${token.price.toLocaleString()}
              </div>
              <div className="token-volume">
                <span>24h Volume:</span>
                <strong>{token.volume}</strong>
              </div>
              <button className="token-btn">View Details</button>
            </div>
          ))}
        </div>
      </section>

      <section className="data-connect-section">
        <AdvancedCharts title="Market Analysis" showLegend={true} />
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Key Metrics</span>
          <h2>What You Can Analyze</h2>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <TrendingUp size={32} />
            <h3>Price & Volume</h3>
            <p>Live prices, 24h changes, trading volume, and market cap across all exchanges.</p>
          </div>

          <div className="metric-card">
            <BarChart3 size={32} />
            <h3>On-Chain Data</h3>
            <p>Transaction volume, active addresses, whale movements, and network activity.</p>
          </div>

          <div className="metric-card">
            <TrendingUp size={32} />
            <h3>Market Structure</h3>
            <p>Liquidity pools, order book depth, spread analysis, and market concentration.</p>
          </div>

          <div className="metric-card">
            <BarChart3 size={32} />
            <h3>Financial Health</h3>
            <p>Revenue metrics, fee data, burn rates, and protocol economics fundamentals.</p>
          </div>

          <div className="metric-card">
            <TrendingUp size={32} />
            <h3>Sentiment Analysis</h3>
            <p>On-chain sentiment, social volume, influencer activity, and retail interest.</p>
          </div>

          <div className="metric-card">
            <BarChart3 size={32} />
            <h3>Comparative Insights</h3>
            <p>Peer benchmarking, sector trends, correlation analysis, and competitive metrics.</p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .explorer-search {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px 20px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 215, 0, 0.18);
          border-radius: 16px;
          margin-top: 24px;
        }

        .explorer-search input {
          flex: 1;
          background: transparent;
          border: none;
          color: #fff;
          font-size: 1rem;
          outline: none;
        }

        .explorer-search input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .tokens-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
          margin-top: 28px;
        }

        .token-card {
          padding: 24px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 215, 0, 0.12);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.2s ease;
        }

        .token-card:hover {
          background: rgba(255, 215, 0, 0.08);
          border-color: rgba(255, 215, 0, 0.24);
          transform: translateY(-2px);
        }

        .token-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .token-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .token-info strong {
          color: #fff;
          font-size: 1.2rem;
        }

        .token-info span {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .token-change {
          padding: 6px 12px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .token-change.positive {
          background: rgba(76, 175, 80, 0.2);
          color: #4caf50;
        }

        .token-change.negative {
          background: rgba(244, 67, 54, 0.2);
          color: #f44336;
        }

        .token-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffd700;
        }

        .token-volume {
          display: flex;
          justify-content: space-between;
          padding: 12px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 8px;
        }

        .token-volume span {
          color: rgba(255, 255, 255, 0.7);
        }

        .token-volume strong {
          color: #fff;
        }

        .token-btn {
          padding: 12px;
          background: linear-gradient(135deg, #ffd700, #ffb500);
          border: none;
          border-radius: 10px;
          color: #000;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .token-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 24px rgba(255, 215, 0, 0.3);
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-top: 28px;
        }

        .metric-card {
          padding: 28px;
          border-radius: 16px;
          background: rgba(255, 215, 0, 0.06);
          border: 1px solid rgba(255, 215, 0, 0.16);
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: center;
        }

        .metric-card svg {
          margin: 0 auto;
          color: #ffd700;
        }

        .metric-card h3 {
          margin: 0;
          color: #fff;
          font-size: 1.2rem;
        }

        .metric-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .tokens-grid {
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          }

          .metrics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
};

export default ExplorerPage;
