import React from 'react';

const coins = ['₿', 'Ξ', '⧫', '◎', '⛎', '⦿'];

const HeroGlobe = () => {
  return (
    <section className="token-terminal-hero">
      <div className="terminal-card">
        <div className="terminal-title">TOKEN TERMINAL</div>
        <div className="terminal-ring">
          {coins.map((symbol, index) => (
            <div key={symbol} className={`coin coin-${index + 1}`}>
              <span>{symbol}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroGlobe;