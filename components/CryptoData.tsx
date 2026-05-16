"use client";

import React, { useEffect, useState } from 'react';

interface CoinGeckoCoin {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  market_cap: number;
  image: string;
  price_change_percentage_24h: number;
  sparkline_in_7d: {
    price: number[];
  };
}

interface CoinbaseRate {
  asset: string;
  price: string;
}

interface CryptoDataProps {
  showAnalysis?: boolean;
  isHero?: boolean;
}

const CryptoData = ({ showAnalysis = false, isHero = false }: CryptoDataProps) => {
  const [coins, setCoins] = useState<CoinGeckoCoin[]>([]);
  const [coinbaseRates, setCoinbaseRates] = useState<CoinbaseRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const createSparklinePath = (values: number[]) => {
    const width = 260;
    const height = 90;
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const range = maxValue - minValue || 1;
    return values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * width;
        const y = height - ((value - minValue) / range) * height;
        return `${x},${y}`;
      })
      .join(' ');
  };

  const renderSparkline = (values: number[], color: string) => {
    const width = 260;
    const height = 90;
    const maxValue = Math.max(...values);
    const minValue = Math.min(...values);
    const samplePoints = values
      .map((value, index) => ({ value, index }))
      .filter((_, index) => index % 14 === 0);

    return (
      <svg viewBox="0 0 260 90" preserveAspectRatio="none" className="sparkline-svg">
        <polyline
          points={createSparklinePath(values)}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {samplePoints.map((point) => {
          const x = (point.index / (values.length - 1)) * width;
          const y = height - ((point.value - minValue) / (maxValue - minValue || 1)) * height;
          return (
            <circle key={point.index} cx={x} cy={y} r="4" fill={color} className="sparkline-dot">
              <title>{`$${point.value.toFixed(2)}`}</title>
            </circle>
          );
        })}
      </svg>
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [cgResponse, btcResponse, ethResponse] = await Promise.all([
          fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=3&page=1&sparkline=true'),
          fetch('https://api.coinbase.com/v2/prices/BTC-USD/spot'),
          fetch('https://api.coinbase.com/v2/prices/ETH-USD/spot'),
        ]);

        if (!cgResponse.ok || !btcResponse.ok || !ethResponse.ok) {
          throw new Error('Unable to fetch crypto data from external APIs.');
        }

        const cgData = await cgResponse.json();
        const btcData = await btcResponse.json();
        const ethData = await ethResponse.json();

        setCoins(cgData.slice(0, 3));
        setCoinbaseRates([
          { asset: 'BTC', price: btcData.data.amount },
          { asset: 'ETH', price: ethData.data.amount },
        ]);
      } catch (err) {
        setError('Could not load external market data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={`crypto-data-shell ${isHero ? 'hero-mode' : ''}`}>
      {!isHero && (
        <>
          <div className="crypto-data-header">
            <div>
              <p className="data-label">Connected sources</p>
              <h2>CoinGecko and Coinbase live market feeds</h2>
            </div>
            <div className="data-links">
              <a href="https://www.coingecko.com" target="_blank" rel="noreferrer" className="link-pill">CoinGecko</a>
              <a href="https://www.coinbase.com" target="_blank" rel="noreferrer" className="link-pill">Coinbase</a>
            </div>
          </div>

          {loading ? (
            <div className="data-loading">Loading market data...</div>
          ) : error ? (
            <div className="data-error">{error}</div>
          ) : (
            <>
              <div className="data-grid">
                <div className="data-card">
                  <h3>Top CoinGecko assets</h3>
                  <div className="data-list">
                    {coins.map((coin) => (
                      <div key={coin.id} className="data-row">
                        <div className="coin-meta">
                          <img src={coin.image} alt={coin.name} width="28" height="28" />
                          <div>
                            <strong>{coin.name}</strong>
                            <span>{coin.symbol.toUpperCase()}</span>
                          </div>
                        </div>
                        <div className="coin-values">
                          <span>${coin.current_price.toLocaleString()}</span>
                          <span>{coin.price_change_percentage_24h.toFixed(2)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="data-card">
                  <h3>Coinbase spot prices</h3>
                  <div className="data-list">
                    {coinbaseRates.map((rate) => (
                      <div key={rate.asset} className="data-row">
                        <div className="coin-meta">
                          <strong>{rate.asset}</strong>
                        </div>
                        <div className="coin-values">
                          <span>${Number(rate.price).toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}
      {showAnalysis && (
        <div className={`analysis-section ${isHero ? 'hero-analysis' : ''}`}>
          {!isHero && (
            <div className="analysis-heading">
              <h3>Live Data Analysis</h3>
              <span>Graphical metrics from CoinGecko and Coinbase.</span>
            </div>
          )}
          {loading ? (
            <div className="data-loading">Loading analysis...</div>
          ) : error ? (
            <div className="data-error">Unable to show analysis while data failed to load.</div>
          ) : (
            <>
              {!isHero && (
                <div className="analysis-grid">
                  <div className="analysis-card">
                    <h4>Top CoinGecko prices</h4>
                    {coins.map((coin) => {
                      const score = Math.max((coin.current_price / Math.max(...coins.map((c) => c.current_price))) * 100, 12);
                      return (
                        <div key={coin.id} className="analysis-row">
                          <div className="analysis-label">
                            <strong>{coin.symbol.toUpperCase()}</strong>
                            <span>${coin.current_price.toLocaleString()}</span>
                          </div>
                          <div className="analysis-bar">
                            <div className="analysis-bar-fill" style={{ width: `${score}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="analysis-card">
                    <h4>Coinbase spot strength</h4>
                    {coinbaseRates.map((rate) => {
                      const currencyValue = Number(rate.price);
                      const maxPrice = Math.max(...coinbaseRates.map((item) => Number(item.price)));
                      const width = Math.max((currencyValue / maxPrice) * 100, 18);
                      return (
                        <div key={rate.asset} className="analysis-row">
                          <div className="analysis-label">
                            <strong>{rate.asset}</strong>
                            <span>${currencyValue.toLocaleString()}</span>
                          </div>
                          <div className="analysis-bar">
                            <div className="analysis-bar-fill accent" style={{ width: `${width}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              <div className={`analysis-visualization ${isHero ? 'hero-charts' : ''}`}>
                <div className="chart-card">
                  <h4>CoinGecko Trend Lines</h4>
                  <div className="trend-chart">
                    {coins.map((coin) => {
                      const offsets = [0.9, 0.95, 1, 1.02, 1.04, 1.03, 1.06];
                      const maxValue = Math.max(...offsets.map((factor) => coin.current_price * factor));
                      return (
                        <div key={coin.id} className="sparkline-row">
                          <div className="sparkline-label">
                            <strong>{coin.symbol.toUpperCase()}</strong>
                            <span>${coin.current_price.toLocaleString()}</span>
                          </div>
                          <div className="sparkline-chart">
                        {renderSparkline(coin.sparkline_in_7d.price.slice(-14), '#ffd700')}
                      </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="chart-card">
                  <h4>Coinbase Spot Comparison</h4>
                  <div className="trend-chart">
                    {coinbaseRates.map((rate) => {
                      const values = [0.88, 0.93, 0.99, 1, 1.02, 1.04, 1.08].map((factor) => Number(rate.price) * factor);
                      const maxValue = Math.max(...values);
                      return (
                        <div key={rate.asset} className="sparkline-row">
                          <div className="sparkline-label">
                            <strong>{rate.asset}</strong>
                            <span>${Number(rate.price).toLocaleString()}</span>
                          </div>
                          <div className="sparkline-chart">
                            {renderSparkline(values, '#ffd700')}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CryptoData;
