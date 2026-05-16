'use client';

import Link from 'next/link';
import { Layers, BarChart3, Share2, Download } from 'lucide-react';
import AdvancedCharts from '@/components/AdvancedCharts';

interface Dashboard {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  lastModified: string;
}

const StudioPage = () => {
  const dashboards: Dashboard[] = [
    {
      id: '1',
      name: 'Market Overview',
      description: 'Real-time market metrics and price trends across major assets',
      icon: <BarChart3 size={24} />,
      lastModified: 'Today',
    },
    {
      id: '2',
      name: 'Protocol Analysis',
      description: 'On-chain revenue, fees, and fundamental metrics dashboard',
      icon: <Layers size={24} />,
      lastModified: 'Yesterday',
    },
    {
      id: '3',
      name: 'Portfolio Tracker',
      description: 'Monitor your positions and calculate P&L across wallets',
      icon: <BarChart3 size={24} />,
      lastModified: '3 days ago',
    },
    {
      id: '4',
      name: 'Competitor Analysis',
      description: 'Compare metrics and strategies across competing protocols',
      icon: <Layers size={24} />,
      lastModified: '1 week ago',
    },
  ];

  const templates = [
    { name: 'Token Financial Model', category: 'Finance' },
    { name: 'On-Chain Activity Monitor', category: 'Analytics' },
    { name: 'Exchange Flow Tracker', category: 'Market' },
    { name: 'Protocol Revenue Analysis', category: 'Finance' },
    { name: 'Community Sentiment Dashboard', category: 'Social' },
    { name: 'Arbitrage Opportunity Finder', category: 'Trading' },
  ];

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Studio</div>
          <h1>Build custom research workflows</h1>
          <p>
            Create, customize, and share professional dashboards combining on-chain analytics, market data, and 
            financial metrics. Perfect for research teams, portfolio managers, and institutional investors.
          </p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => window.open('#', '_blank')}>
              Create New Dashboard
            </button>
            <Link href="/" className="secondary-btn">
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Your Dashboards</span>
          <h2>Recent Projects</h2>
          <p>Access your saved dashboards and create new workflows in seconds.</p>
        </div>

        <div className="dashboards-grid">
          {dashboards.map((dashboard) => (
            <div key={dashboard.id} className="dashboard-card">
              <div className="dashboard-icon">{dashboard.icon}</div>
              <h3>{dashboard.name}</h3>
              <p>{dashboard.description}</p>
              <div className="dashboard-meta">
                <span>Modified {dashboard.lastModified}</span>
              </div>
              <div className="dashboard-actions">
                <button className="dash-btn">Open</button>
                <button className="dash-btn icon-btn" title="Share">
                  <Share2 size={18} />
                </button>
                <button className="dash-btn icon-btn" title="Export">
                  <Download size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="data-connect-section">
        <AdvancedCharts 
          title="Live Dashboard Preview" 
          showLegend={true} 
        />
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Templates</span>
          <h2>Pre-built Dashboard Templates</h2>
          <p>Start with a template and customize it to match your research style.</p>
        </div>

        <div className="templates-grid">
          {templates.map((template, idx) => (
            <div key={idx} className="template-card">
              <div className="template-category">{template.category}</div>
              <h4>{template.name}</h4>
              <button className="template-btn">Use Template</button>
            </div>
          ))}
        </div>
      </section>

      <section className="data-connect-section">
        <div className="section-heading">
          <span className="section-label">Features</span>
          <h2>Everything You Need</h2>
        </div>

        <div className="features-list">
          <div className="feature-item">
            <div className="feature-icon">1</div>
            <div>
              <h4>Drag-and-Drop Builder</h4>
              <p>No coding required. Build complex dashboards with intuitive drag-and-drop components.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">2</div>
            <div>
              <h4>Real-Time Data Sync</h4>
              <p>Metrics update live. See changes instantly as markets move and on-chain data streams in.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">3</div>
            <div>
              <h4>Collaboration Tools</h4>
              <p>Share dashboards with your team, add comments, and collaborate on research in real-time.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">4</div>
            <div>
              <h4>Export & Reporting</h4>
              <p>Export to PDF, schedule reports, and send insights to stakeholders automatically.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">5</div>
            <div>
              <h4>Custom Calculations</h4>
              <p>Build custom metrics with formulas combining multiple data sources and on-chain feeds.</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">6</div>
            <div>
              <h4>Version Control</h4>
              <p>Automatic saving and version history. Roll back to any previous dashboard state.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .dashboards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 24px;
          margin-top: 28px;
        }

        .dashboard-card {
          padding: 28px;
          border-radius: 16px;
          background: rgba(255, 215, 0, 0.08);
          border: 1px solid rgba(255, 215, 0, 0.16);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: all 0.2s ease;
        }

        .dashboard-card:hover {
          background: rgba(255, 215, 0, 0.12);
          border-color: rgba(255, 215, 0, 0.24);
          transform: translateY(-4px);
        }

        .dashboard-icon {
          color: #ffd700;
          width: fit-content;
        }

        .dashboard-card h3 {
          margin: 0;
          color: #fff;
          font-size: 1.2rem;
        }

        .dashboard-card p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.95rem;
          line-height: 1.6;
          flex: 1;
        }

        .dashboard-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
        }

        .dashboard-actions {
          display: flex;
          gap: 8px;
        }

        .dash-btn {
          flex: 1;
          padding: 10px 14px;
          background: linear-gradient(135deg, #ffd700, #ffb500);
          border: none;
          border-radius: 8px;
          color: #000;
          font-weight: 600;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }

        .dash-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(255, 215, 0, 0.3);
        }

        .dash-btn.icon-btn {
          flex: none;
          width: 40px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .templates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 16px;
          margin-top: 28px;
        }

        .template-card {
          padding: 20px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 215, 0, 0.12);
          display: flex;
          flex-direction: column;
          gap: 12px;
          transition: all 0.2s ease;
        }

        .template-card:hover {
          background: rgba(255, 215, 0, 0.08);
        }

        .template-category {
          display: inline-block;
          padding: 4px 12px;
          background: rgba(255, 215, 0, 0.2);
          border-radius: 6px;
          font-size: 0.8rem;
          color: #ffd700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          width: fit-content;
        }

        .template-card h4 {
          margin: 0;
          color: #fff;
          font-size: 1rem;
        }

        .template-btn {
          padding: 8px 16px;
          background: rgba(255, 215, 0, 0.2);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: 8px;
          color: #ffd700;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .template-btn:hover {
          background: rgba(255, 215, 0, 0.3);
        }

        .features-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 28px;
          margin-top: 28px;
        }

        .feature-item {
          display: flex;
          gap: 20px;
          padding: 24px;
          border-radius: 16px;
          background: rgba(255, 215, 0, 0.06);
          border: 1px solid rgba(255, 215, 0, 0.12);
        }

        .feature-icon {
          min-width: 48px;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #ffd700, #ffb500);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #000;
          font-weight: 700;
          font-size: 1.2rem;
        }

        .feature-item h4 {
          margin: 0 0 8px;
          color: #fff;
        }

        .feature-item p {
          margin: 0;
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .dashboards-grid {
            grid-template-columns: 1fr;
          }

          .templates-grid {
            grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          }

          .feature-item {
            flex-direction: column;
          }
        }
      `}</style>
    </main>
  );
};

export default StudioPage;
