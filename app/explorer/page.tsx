import Link from 'next/link';

const ExplorerPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Explorer</div>
          <h1>Explorer: deep market research</h1>
          <p>
            The Explorer page consolidates standardized token metrics, chain health indicators, trading volume, liquidity, and market structure into one reference view.
            We combine on-chain transaction history, protocol revenue sources, and available market feeds for a complete research foundation.
          </p>
          <ul className="info-list">
            <li>Live token metrics and market cap comparisons.</li>
            <li>On-chain performance trends from multiple blockchain sources.</li>
            <li>Protocol health indicators and revenue breakdowns.</li>
            <li>Asset-class benchmarking across DeFi, NFTs, and layer-1 networks.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ExplorerPage;
