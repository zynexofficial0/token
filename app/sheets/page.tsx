import Link from 'next/link';

const SheetsPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Sheets</div>
          <h1>Sheets: live spreadsheet data integration</h1>
          <p>
            Sheets brings blockchain metrics directly into Excel and Google Sheets using custom formulas and live refresh.
            The integration pulls data from token analytics, on-chain flows, and market metrics so teams can work in familiar spreadsheet workflows.
          </p>
          <ul className="info-list">
            <li>Live blockchain metrics in spreadsheet formulas.</li>
            <li>Pre-built functions for revenue, fees, and token health.</li>
            <li>Updates from multiple sources including chain explorers and price feeds.</li>
            <li>Ideal for research, modeling, and investor reporting.</li>
          </ul>
          <Link href="/" className="secondary-btn">
            Back to Homepage
          </Link>
        </div>
      </section>
    </main>
  );
};

export default SheetsPage;
