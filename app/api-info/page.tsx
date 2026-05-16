import Link from 'next/link';

const ApiInfoPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">API</div>
          <h1>API: developer access to normalized metrics</h1>
          <p>
            The API page explains how to access clean blockchain and financial metrics through a developer-friendly REST endpoint.
            It includes standardized definitions, endpoint examples, and how the data is sourced from market feeds, chain explorers, and protocol reports.
          </p>
          <ul className="info-list">
            <li>REST endpoints for on-chain revenue, fees, and token metrics.</li>
            <li>Standardized metric definitions for consistent analysis.</li>
            <li>Sources include blockchain explorers, exchange data, and protocol economics.</li>
            <li>Easy integration for apps, dashboards, and automated reports.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ApiInfoPage;
