"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '../components/Button';
import CryptoData from '../components/CryptoData';

const HomePage = () => {
    const router = useRouter();
    const [showAnalysis, setShowAnalysis] = useState(false);

    const productCards = [
        {
            href: '/explorer',
            title: 'Explorer',
            description: 'Browse and compare standardized token metrics, liquidity, and market behavior in one place.',
        },
        {
            href: '/studio',
            title: 'Studio',
            description: 'Build custom dashboards and share research with teammates using repeatable workflows.',
        },
        {
            href: '/mcr-info',
            title: 'MCR Info',
            description: 'Monitor portfolio and market exposures with clear market coverage and reporting.',
        },
        {
            href: '/sheets',
            title: 'Sheets',
            description: 'Pull blockchain data directly into Excel and Google Sheets with familiar formulas.',
        },
        {
            href: '/api-info',
            title: 'API',
            description: 'Access on-chain metrics through a developer-friendly REST API with consistent definitions.',
        },
        {
            href: '/data-room',
            title: 'Data Room',
            description: 'Query raw blockchain data and enriched contract events in your own warehouse.',
        },
    ];

    const fundamentalCards = [
        {
            title: 'Historical onchain metrics',
            description: 'Track blockchain fees, revenue, and activity over time with comparable trends and charts.',
        },
        {
            title: 'Fees for L1 blockchains',
            description: 'Compare transaction costs and protocol revenue across the leading layer 1 networks.',
        },
        {
            title: 'Tokenized assets',
            description: 'Measure market cap, trading volume, and price changes for tokenized asset classes.',
        },
        {
            title: 'Market sectors',
            description: 'Visualize how fees and revenue are distributed across exchanges, NFTs, DeFi, and more.',
        },
        {
            title: 'Financial statements',
            description: 'Analyze revenue, expenses, and profit using standardized financial reporting formats.',
        },
        {
            title: 'Dive deeper with Queries',
            description: 'Write and execute SQL against raw blockchain data with autocomplete and instant results.',
        },
        {
            title: 'Sheets integration',
            description: 'Pull blockchain data directly into spreadsheets with custom formulas and live refresh.',
        },
        {
            title: 'REST API',
            description: 'Access normalized blockchain metrics through a flexible, documented API.',
        },
        {
            title: 'Access our data warehouse',
            description: 'Query raw blockchain data directly in your own warehouse for advanced analysis.',
        },
    ];

    const testimonials = [
        {
            name: 'Doran Mitcham',
            role: 'Google',
            quote: 'Token Terminal reduces turn raw onchain chaos into structure, institutional insight, and a clear story.',
        },
        {
            name: 'Felipe Montealegre',
            role: 'Truval',
            quote: 'Their standards for token metrics and on-chain insights are a foundation for institutional work.',
        },
        {
            name: 'Cosmo Jung',
            role: 'Params',
            quote: 'The dashboards and focus on token infrastructure make this one of the best sources for crypto analysis.',
        },
        {
            name: 'Ryan Ramussen',
            role: 'Institutional Investor',
            quote: 'Token Terminal has been an invaluable tool for researching emerging crypto assets and markets.',
        },
        {
            name: 'Marcos Varela',
            role: 'Aecadia Partners',
            quote: 'Token Terminal gives me clear, accurate, and up-to-date data to make better research decisions.',
        },
        {
            name: 'Martin Latreaver',
            role: 'Market Analyst',
            quote: 'Their platform has been instrumental in framing market conversations and alpha generation.',
        },
        {
            name: 'Sari Gung',
            role: 'Crypto Capital',
            quote: 'As a crypto investor, I spend a lot of time trying to understand what matters. Token Terminal simplifies that process.',
        },
        {
            name: 'Katie Talal',
            role: 'Arbi',
            quote: 'Token Terminal saves many hours of work by aggregating financial metrics into an accessible source.',
        },
    ];

    const handleExploreData = () => {
        router.push('/data');
    };

    const scrollToData = () => {
        const dataSection = document.getElementById('crypto-data');
        if (dataSection) {
            dataSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleAnalysisToggle = () => {
        setShowAnalysis((prev) => {
            const next = !prev;
            if (next) {
                scrollToData();
            }
            return next;
        });
    };

    return (
        <main className="page-shell">
            <section className="hero-section">
                <div className="hero-copy">
                    <div className="hero-label">Blockchain data</div>
                    <h1>you can understand.</h1>
                    <p>Token Terminal transforms raw on-chain metrics into premium institutional insights. Explore standardized data, a unified analytics experience, and powerful, trustworthy charts.</p>
                    <div className="hero-actions">
                        <Button type="button" className="primary-btn" onClick={handleExploreData}>
                            Explore Data
                        </Button>
                        <button type="button" className="secondary-btn" onClick={handleAnalysisToggle}>
                            {showAnalysis ? 'Hide Analysis' : 'Analysis'}
                        </button>
                    </div>
                    <div className="quick-links">
                        <a href="https://www.coingecko.com/en" target="_blank" rel="noreferrer">COINGECKO</a>
                        <a href="https://www.coinbase.com/" target="_blank" rel="noreferrer">COINBASE</a>
                        <a href="#crypto-data">LIVE DATA</a>
                    </div>
                </div>
                <div className="hero-panel">
                    <div className="hero-card">
                        <div className="hero-card-header">
                            <span>Financial Statement</span>
                            <strong>Ethereum</strong>
                        </div>
                        <div className="hero-card-grid">
                            <div>
                                <small>Revenue</small>
                                <strong>$5.6B</strong>
                            </div>
                            <div>
                                <small>Net Income</small>
                                <strong>$1.4B</strong>
                            </div>
                            <div>
                                <small>Growth</small>
                                <strong>27%</strong>
                            </div>
                            <div>
                                <small>Market Cap</small>
                                <strong>$215B</strong>
                            </div>
                        </div>
                        <div className="hero-card-footer">
                            <span>Live on-chain data</span>
                            <strong>99.98% uptime</strong>
                        </div>
                    </div>
                    <CryptoData showAnalysis={true} isHero={true} />
                </div>
            </section>
            <section className="trusted-section">
                <p>Trusted by</p>
                <div className="trusted-logos">
                    <span>Google</span>
                    <span>Binance</span>
                    <span>Bloomberg</span>
                    <span>Coinbase</span>
                    <span>Pantera</span>
                </div>
            </section>
            <section id="products" className="product-section">
                <div className="section-heading">
                    <span className="section-label">Platform Products</span>
                    <h2>Tools built for every on-chain workflow</h2>
                    <p>Jump into the data products that help you explore, build, monitor, and integrate blockchain insights faster.</p>
                </div>
                <div className="product-grid">
                    {productCards.map((card) => (
                        <Link key={card.title} href={card.href} className="product-card">
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </Link>
                    ))}
                </div>
            </section>
            <section id="onchain-fundamentals" className="fundamentals-section">
                <div className="section-heading">
                    <span className="section-label">Onchain fundamentals</span>
                    <h2>Onchain fundamentals you can understand</h2>
                    <p>Track the metrics that matter across tokens, blockchains, and business models with clear, standardized reporting.</p>
                </div>
                <div className="fundamentals-grid">
                    {fundamentalCards.map((item) => (
                        <article key={item.title} className="fundamental-card">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </article>
                    ))}
                </div>
            </section>
            <section id="customer-testimonials" className="testimonials-section">
                <div className="section-heading">
                    <span className="section-label">Customer stories</span>
                    <h2>Hear from our customers</h2>
                </div>
                <div className="testimonial-grid">
                    {testimonials.map((item) => (
                        <article key={item.name} className="testimonial-card">
                            <p>“{item.quote}”</p>
                            <div className="testimonial-meta">
                                <strong>{item.name}</strong>
                                <span>{item.role}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
            <section id="crypto-data" className="data-connect-section">
                <CryptoData showAnalysis={showAnalysis} />
            </section>
            <section className="feature-section">
                <div className="feature-card">
                    <h3>Source of truth for onchain data</h3>
                    <p>Capture clean, normalized blockchain metrics across hundreds of tokens and protocols.</p>
                </div>
                <div className="feature-card">
                    <h3>Standardized analytics</h3>
                    <p>Use comparable financial and on-chain reports built for institutional workflows.</p>
                </div>
                <div className="feature-card">
                    <h3>Data you can act on</h3>
                    <p>Unlock revenue intelligence, risk signals, and token health in one elegant dashboard.</p>
                </div>
            </section>
        </main>
    );
};

export default HomePage;