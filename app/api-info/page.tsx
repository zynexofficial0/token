'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Copy, ChevronDown } from 'lucide-react';

interface ApiEndpoint {
  method: 'GET' | 'POST';
  path: string;
  description: string;
  example: string;
  response: string;
}

const ApiInfoPage = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedEndpoint, setExpandedEndpoint] = useState<number | null>(0);

  const endpoints: ApiEndpoint[] = [
    {
      method: 'GET',
      path: '/api/metrics/price/{symbol}',
      description: 'Get current price and 24h change for a token',
      example: 'curl https://api.token-terminal.com/metrics/price/bitcoin',
      response: JSON.stringify({
        symbol: 'BTC',
        price: 45230.50,
        change_24h: 2.3,
        market_cap: 890000000000,
        volume_24h: 28000000000,
      }, null, 2),
    },
    {
      method: 'GET',
      path: '/api/metrics/fees/{symbol}',
      description: 'Get blockchain fees data for a specific network',
      example: 'curl https://api.token-terminal.com/metrics/fees/ethereum?range=7d',
      response: JSON.stringify({
        symbol: 'ETH',
        total_fees: 2300000,
        avg_gas_price: 45,
        transaction_count: 1250000,
        period: '24h',
      }, null, 2),
    },
    {
      method: 'GET',
      path: '/api/metrics/revenue/{symbol}',
      description: 'Get protocol revenue metrics and trends',
      example: 'curl https://api.token-terminal.com/metrics/revenue/ethereum',
      response: JSON.stringify({
        symbol: 'ETH',
        daily_revenue: 2300000,
        weekly_revenue: 15000000,
        revenue_30day: 58000000,
        trend: '+12.3%',
      }, null, 2),
    },
    {
      method: 'GET',
      path: '/api/metrics/holders/{symbol}',
      description: 'Get token holder statistics and whale activity',
      example: 'curl https://api.token-terminal.com/metrics/holders/bitcoin',
      response: JSON.stringify({
        symbol: 'BTC',
        total_holders: 45230000,
        whale_count: 2341,
        distribution: { top_1_percent: 24.5, top_10_percent: 58.3 },
      }, null, 2),
    },
    {
      method: 'GET',
      path: '/api/metrics/volume/{symbol}',
      description: 'Get trading volume across major exchanges',
      example: 'curl https://api.token-terminal.com/metrics/volume/ethereum?exchanges=all',
      response: JSON.stringify({
        symbol: 'ETH',
        exchange_volumes: {
          binance: 8500000,
          coinbase: 3200000,
          kraken: 2100000,
        },
        total_24h: 28000000,
      }, null, 2),
    },
    {
      method: 'GET',
      path: '/api/metrics/onchain/{symbol}',
      description: 'Get comprehensive on-chain metrics and activity',
      example: 'curl https://api.token-terminal.com/metrics/onchain/solana',
      response: JSON.stringify({
        symbol: 'SOL',
        active_addresses: 450000,
        transaction_volume: 1200000,
        new_addresses: 25000,
        large_transactions: 1240,
      }, null, 2),
    },
  ];

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">REST API</div>
          <h1>Developer-friendly blockchain metrics API</h1>
          <p>
            Access normalized on-chain and market metrics through our REST API. Get standardized definitions for revenue, 
            fees, token metrics, and on-chain activity with consistent data across all blockchains and tokens.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => window.open('#', '_blank')}>
              Get API Key
            </button>
            <a href="/" className="secondary-btn">
              Back to Home
            </a>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Base URL</span>
          <h2>API Endpoints</h2>
          <p>All requests use HTTPS to the following base URL. Include your API key in the Authorization header.</p>
        </div>

        <div className="api-base-url">
          <code>https://api.token-terminal.com/v1</code>
          <button 
            className="copy-btn"
            onClick={() => copyToClipboard('https://api.token-terminal.com/v1')}
          >
            {copiedCode === 'https://api.token-terminal.com/v1' ? '✓' : <Copy size={18} />}
          </button>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Reference</span>
          <h2>Available Endpoints</h2>
        </div>

        <div className="endpoints-list">
          {endpoints.map((endpoint, idx) => (
            <div key={idx} className="endpoint-item">
              <button
                className="endpoint-header"
                onClick={() => setExpandedEndpoint(expandedEndpoint === idx ? null : idx)}
              >
                <div className="endpoint-method">
                  <span className={`method-badge method-${endpoint.method}`}>
                    {endpoint.method}
                  </span>
                  <code className="endpoint-path">{endpoint.path}</code>
                </div>
                <ChevronDown 
                  size={20} 
                  style={{
                    transform: expandedEndpoint === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                  }}
                />
              </button>

              {expandedEndpoint === idx && (
                <div className="endpoint-details">
                  <div className="detail-section">
                    <h4>Description</h4>
                    <p>{endpoint.description}</p>
                  </div>

                  <div className="detail-section">
                    <h4>Example Request</h4>
                    <div className="code-block">
                      <code>{endpoint.example}</code>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(endpoint.example)}
                      >
                        {copiedCode === endpoint.example ? '✓' : <Copy size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>Example Response</h4>
                    <div className="code-block response">
                      <pre><code>{endpoint.response}</code></pre>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(endpoint.response)}
                      >
                        {copiedCode === endpoint.response ? '✓' : <Copy size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Authentication</span>
          <h2>API Key Setup</h2>
          <p>Include your API key in every request using the Authorization header.</p>
        </div>

        <div className="auth-example">
          <h4>Header Format</h4>
          <div className="code-block">
            <code>Authorization: Bearer YOUR_API_KEY</code>
            <button 
              className="copy-btn"
              onClick={() => copyToClipboard('Authorization: Bearer YOUR_API_KEY')}
            >
              {copiedCode === 'Authorization: Bearer YOUR_API_KEY' ? '✓' : <Copy size={16} />}
            </button>
          </div>

          <h4 style={{ marginTop: '20px' }}>JavaScript Example</h4>
          <div className="code-block">
            <code>{`const response = await fetch('https://api.token-terminal.com/v1/metrics/price/bitcoin', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});
const data = await response.json();`}</code>
            <button 
              className="copy-btn"
              onClick={() => copyToClipboard(`const response = await fetch('https://api.token-terminal.com/v1/metrics/price/bitcoin', {
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
});
const data = await response.json();`)}
            >
              {copiedCode?.includes('const response') ? '✓' : <Copy size={16} />}
            </button>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Rate Limits</span>
          <h2>Usage Restrictions</h2>
        </div>

        <div className="rate-limits-grid">
          <div className="limit-card">
            <h4>Free Tier</h4>
            <div className="limit-value">100 requests/hour</div>
            <p>Perfect for development and testing</p>
          </div>

          <div className="limit-card">
            <h4>Pro Tier</h4>
            <div className="limit-value">10,000 requests/hour</div>
            <p>For production applications</p>
          </div>

          <div className="limit-card">
            <h4>Enterprise</h4>
            <div className="limit-value">Custom limits</div>
            <p>For high-volume integrations</p>
          </div>

          <div className="limit-card">
            <h4>Response Time</h4>
            <div className="limit-value">{'<200ms'} p95</div>
            <p>Fast, consistent performance</p>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="cta-section">
          <h2>Ready to build with our API?</h2>
          <p>Get started with a free API key and access normalized blockchain metrics instantly.</p>
          <div className="cta-buttons">
            <button className="primary-btn" onClick={() => window.open('#', '_blank')}>
              Get Free API Key
            </button>
            <a href="/" className="secondary-btn">
              View Docs
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        .api-base-url {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 20px;
          background: rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(255, 215, 0, 0.2);
          border-radius: 12px;
          margin-top: 20px;
          max-width: 600px;
        }

        .api-base-url code {
          font-family: 'Courier New', monospace;
          color: #ffd700;
          font-size: 1rem;
          flex: 1;
        }

        .endpoints-list {
          margin-top: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .endpoint-item {
          border: 1px solid rgba(255, 215, 0, 0.16);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.02);
          overflow: hidden;
        }

        .endpoint-header {
          width: 100%;
          padding: 20px;
          background: rgba(255, 215, 0, 0.06);
          border: none;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          transition: background 0.2s;
        }

        .endpoint-header:hover {
          background: rgba(255, 215, 0, 0.1);
        }

        .endpoint-method {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          text-align: left;
        }

        .method-badge {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          min-width: 60px;
          text-align: center;
        }

        .method-GET {
          background: rgba(76, 175, 80, 0.3);
          color: #4caf50;
          border: 1px solid rgba(76, 175, 80, 0.5);
        }

        .method-POST {
          background: rgba(33, 150, 243, 0.3);
          color: #2196f3;
          border: 1px solid rgba(33, 150, 243, 0.5);
        }

        .endpoint-path {
          font-family: 'Courier New', monospace;
          color: #ffd700;
          font-size: 0.95rem;
        }

        .endpoint-details {
          padding: 24px;
          background: rgba(0, 0, 0, 0.4);
          border-top: 1px solid rgba(255, 215, 0, 0.12);
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .detail-section {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .detail-section h4 {
          margin: 0;
          color: #ffd700;
          font-size: 0.95rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .detail-section p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        .code-block {
          position: relative;
          padding: 16px;
          background: rgba(0, 0, 0, 0.8);
          border: 1px solid rgba(255, 215, 0, 0.12);
          border-radius: 10px;
          overflow-x: auto;
        }

        .code-block code {
          font-family: 'Courier New', monospace;
          color: #ffd700;
          font-size: 0.9rem;
          line-height: 1.6;
          white-space: pre-wrap;
          word-break: break-all;
        }

        .code-block.response {
          display: flex;
          gap: 12px;
        }

        .code-block.response pre {
          flex: 1;
          margin: 0;
        }

        .copy-btn {
          background: rgba(255, 215, 0, 0.2);
          border: 1px solid rgba(255, 215, 0, 0.3);
          color: #ffd700;
          padding: 8px 12px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .copy-btn:hover {
          background: rgba(255, 215, 0, 0.3);
        }

        .auth-example {
          padding: 24px;
          background: rgba(255, 215, 0, 0.06);
          border: 1px solid rgba(255, 215, 0, 0.18);
          border-radius: 16px;
          margin-top: 20px;
        }

        .auth-example h4 {
          margin: 0 0 12px;
          color: #ffd700;
        }

        .rate-limits-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
          margin-top: 28px;
        }

        .limit-card {
          padding: 24px;
          background: rgba(255, 215, 0, 0.08);
          border: 1px solid rgba(255, 215, 0, 0.16);
          border-radius: 16px;
          text-align: center;
        }

        .limit-card h4 {
          margin: 0 0 12px;
          color: #fff;
        }

        .limit-value {
          font-size: 1.6rem;
          font-weight: 700;
          color: #ffd700;
          margin-bottom: 8px;
        }

        .limit-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
        }

        .cta-section {
          text-align: center;
          padding: 48px 32px;
          border-radius: 24px;
          background: linear-gradient(135deg, rgba(255, 215, 0, 0.12), rgba(255, 185, 0, 0.06));
          border: 1px solid rgba(255, 215, 0, 0.2);
          margin: 40px 0 0;
        }

        .cta-section h2 {
          margin: 0 0 12px;
          font-size: 2rem;
          color: #fff;
        }

        .cta-section p {
          margin: 0 0 24px;
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.1rem;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 768px) {
          .endpoint-header {
            flex-wrap: wrap;
          }

          .endpoint-method {
            width: 100%;
            margin-bottom: 8px;
          }

          .rate-limits-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-section {
            padding: 32px 16px;
          }

          .cta-section h2 {
            font-size: 1.5rem;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .primary-btn,
          .secondary-btn {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
};

export default ApiInfoPage;
