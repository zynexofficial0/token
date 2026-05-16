'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Copy, Download, Play } from 'lucide-react';

interface ApiExample {
  formula: string;
  description: string;
  result: string;
}

const SheetsPage = () => {
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  const sheetsFormulas: ApiExample[] = [
    {
      formula: '=TOKEN_PRICE("bitcoin")',
      description: 'Get live Bitcoin price in USD',
      result: '$45,230.50',
    },
    {
      formula: '=TOKEN_MARKET_CAP("ethereum")',
      description: 'Get Ethereum market cap',
      result: '$234.5B',
    },
    {
      formula: '=BLOCKCHAIN_FEES("ethereum", "24h")',
      description: 'Get total Ethereum fees in last 24 hours',
      result: '$2.3M',
    },
    {
      formula: '=TOKEN_VOLUME("solana")',
      description: 'Get Solana 24h trading volume',
      result: '$1.2B',
    },
    {
      formula: '=BLOCKCHAIN_TXN_COUNT("bitcoin", "1h")',
      description: 'Get Bitcoin transaction count for last hour',
      result: '425,821',
    },
    {
      formula: '=TOKEN_SENTIMENT("ethereum")',
      description: 'Get sentiment score from on-chain activity',
      result: '0.72 (Positive)',
    },
  ];

  const copyToClipboard = (formula: string) => {
    navigator.clipboard.writeText(formula);
    setCopiedFormula(formula);
    setTimeout(() => setCopiedFormula(null), 2000);
  };

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Sheets Integration</div>
          <h1>Live data directly in spreadsheets</h1>
          <p>
            Bring blockchain metrics and crypto data directly into Google Sheets and Excel with our custom formula functions. 
            Access real-time prices, market caps, on-chain activity, and institutional metrics seamlessly.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => window.open('#', '_blank')}>
              Install Add-on
            </button>
            <a href="/" className="secondary-btn">
              Back to Home
            </a>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Formula Library</span>
          <h2>Available Functions</h2>
          <p>Copy and paste these formulas into any cell. Functions auto-refresh every 5 minutes with live market data.</p>
        </div>

        <div className="formulas-grid">
          {sheetsFormulas.map((example, idx) => (
            <div key={idx} className="formula-card">
              <div className="formula-header">
                <code className="formula-text">{example.formula}</code>
                <button
                  className="copy-btn"
                  onClick={() => copyToClipboard(example.formula)}
                  title="Copy formula"
                >
                  {copiedFormula === example.formula ? '✓ Copied!' : <Copy size={18} />}
                </button>
              </div>
              <p className="formula-description">{example.description}</p>
              <div className="formula-result">
                <span>Result:</span>
                <strong>{example.result}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Setup Guide</span>
          <h2>Get Started in 3 Steps</h2>
        </div>

        <div className="setup-steps">
          <div className="step-card">
            <div className="step-number">1</div>
            <h3>Install the Add-on</h3>
            <p>
              Open Google Sheets and go to Extensions → Add-ons → Get add-ons. Search for "Token Terminal" 
              and click Install. This takes about 30 seconds.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">2</div>
            <h3>Enter Your API Key</h3>
            <p>
              Click Extensions → Token Terminal → Set API Key. Paste your API key from your Token Terminal dashboard. 
              Your key is private and never shared with third parties.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">3</div>
            <h3>Start Using Formulas</h3>
            <p>
              Type any formula from the library above into a cell and press Enter. The formula will execute and 
              pull live data. Drag down to repeat across rows!
            </p>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Advanced Features</span>
          <h2>Excel & Sheets Pro Tips</h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <h3>Refresh Control</h3>
            <p>
              Data updates every 5 minutes automatically. Use the Manual Refresh button for instant updates 
              or set custom intervals in your account settings.
            </p>
          </div>

          <div className="feature-card">
            <h3>Array Formulas</h3>
            <p>
              Use array syntax to pull data for multiple tokens at once: =TOKEN_PRICES(bitcoin, ethereum, solana)
            </p>
          </div>

          <div className="feature-card">
            <h3>Historical Data</h3>
            <p>
              Access historical metrics with date ranges: =TOKEN_PRICE_HISTORY("bitcoin", "2024-01-01", "2024-01-31")
            </p>
          </div>

          <div className="feature-card">
            <h3>Error Handling</h3>
            <p>
              All functions include error handling. Invalid tokens return #N/A with a helpful message. 
              Check your formula syntax or API limits.
            </p>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="cta-section">
          <h2>Ready to get started?</h2>
          <p>Install the add-on and start pulling blockchain data in seconds.</p>
          <div className="cta-buttons">
            <button className="primary-btn" onClick={() => window.open('#', '_blank')}>
              Install Google Sheets Add-on
            </button>
            <a href="/" className="secondary-btn">
              Learn More
            </a>
          </div>
        </div>
      </section>

      <style jsx>{`
        .formulas-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
          margin-top: 28px;
        }

        .formula-card {
          padding: 24px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 215, 0, 0.16);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.2s ease;
        }

        .formula-card:hover {
          background: rgba(255, 215, 0, 0.08);
          border-color: rgba(255, 215, 0, 0.24);
        }

        .formula-header {
          display: flex;
          align-items: center;
          gap: 12px;
          background: rgba(0, 0, 0, 0.4);
          padding: 12px;
          border-radius: 12px;
          justify-content: space-between;
        }

        .formula-text {
          font-family: 'Courier New', monospace;
          color: #ffd700;
          font-size: 0.9rem;
          flex: 1;
          overflow-x: auto;
          white-space: nowrap;
        }

        .copy-btn {
          background: rgba(255, 215, 0, 0.2);
          border: 1px solid rgba(255, 215, 0, 0.3);
          color: #ffd700;
          padding: 6px 10px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .copy-btn:hover {
          background: rgba(255, 215, 0, 0.3);
        }

        .formula-description {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        .formula-result {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          background: rgba(255, 215, 0, 0.06);
          border-radius: 10px;
          border: 1px solid rgba(255, 215, 0, 0.12);
        }

        .formula-result span {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .formula-result strong {
          color: #ffd700;
          font-family: 'Courier New', monospace;
        }

        .setup-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
          margin-top: 28px;
        }

        .step-card {
          padding: 28px;
          border-radius: 20px;
          background: rgba(255, 215, 0, 0.08);
          border: 1px solid rgba(255, 215, 0, 0.18);
          display: flex;
          flex-direction: column;
          gap: 16px;
          position: relative;
        }

        .step-number {
          position: absolute;
          top: -16px;
          left: 24px;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #ffd700, #ffb500);
          color: #000;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.6rem;
          font-weight: 700;
        }

        .step-card h3 {
          margin: 16px 0 0;
          color: #fff;
          font-size: 1.2rem;
        }

        .step-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.8;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 28px;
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
          .formulas-grid {
            grid-template-columns: 1fr;
          }

          .setup-steps {
            grid-template-columns: 1fr;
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

export default SheetsPage;
