import Link from 'next/link';

const McrInfoPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">MCR Info</div>
          <h1>MCR Info: market coverage and reporting</h1>
          <p>
            MCR Info combines market coverage, chain revenue signals, and coverage rules across multiple data sources to give you a richer view of token economics.
            This page highlights how the platform gathers information from market feeds, blockchain activity, and financial reporting standards.
          </p>
          <ul className="info-list">
            <li>Token coverage across major chains and sector classifications.</li>
            <li>Revenue and fee sources from block explorers and protocol data.</li>
            <li>Market health signals from liquidity and trading activity.</li>
            <li>Structured insights for institutional-level portfolio analysis.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default McrInfoPage;
