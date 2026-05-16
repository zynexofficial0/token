import CryptoData from '../../components/CryptoData';

const DataPage = () => {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-label">Detailed data</div>
          <h1>Live crypto analytics.</h1>
          <p>View in-depth CoinGecko and Coinbase market data on its own page.</p>
        </div>
      </section>
      <section className="data-connect-section">
        <CryptoData showAnalysis />
      </section>
    </main>
  );
};

export default DataPage;
