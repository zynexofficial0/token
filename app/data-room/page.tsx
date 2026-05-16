import Link from 'next/link';

const DataRoomPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Data Room</div>
          <h1>Data Room: raw warehouse analytics</h1>
          <p>
            Data Room provides access to raw blockchain data and decoded contract events in your own warehouse.
            It is designed for advanced users who need full transparency, SQL access, and enterprise-grade data integration.
          </p>
          <ul className="info-list">
            <li>Query raw blockchain tables and transaction history.</li>
            <li>Decoded contract events for on-chain analytics.</li>
            <li>Warehouse-ready exports with support for SQL and BI tools.</li>
            <li>Combined sourcing from blockchain nodes, explorer APIs, and internal reconciliations.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default DataRoomPage;
