import Link from 'next/link';

const StudioPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Studio</div>
          <h1>Studio: build and share financial workflows</h1>
          <p>
            Studio is designed for analysts and research teams who need repeatable dashboards and rich reporting across on-chain and market data.
            The workflow includes structured dashboards, saved views, and data export options from multiple sources.
          </p>
          <ul className="info-list">
            <li>Custom dashboards and scenario-based research.</li>
            <li>Shared templates for token financial reporting.</li>
            <li>Aggregated insights from chain analytics, exchange flows, and revenue data.</li>
            <li>Export-ready views for presentations and internal distribution.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default StudioPage;
