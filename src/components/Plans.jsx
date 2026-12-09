import React, { useState } from 'react';

export default function Plans({ initialPlans = [], whatsappNumber = '573180046952' }) {
  const [activeTab, setActiveTab] = useState('memberships');

  const visiblePlans = initialPlans.filter((p) =>
    activeTab === 'short' ? p.category === 'short' : p.category !== 'short'
  );

  const checkIcon = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );

  return (
    <section className="plans" id="planes">
      <div className="container">
        <div className="plans__header reveal visible">
          <div className="section-badge">Planes · $0 Matrícula</div>
          <h2 className="section-title">Elige Tu <span>Plan</span></h2>
          <p className="section-subtitle">
            Sin matrícula, sin contratos trampa ni cláusulas de permanencia.
            Entrenador de planta incluido desde el día uno.
          </p>

          <div className="plans__tabs" role="tablist" aria-label="Categorías de planes">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'memberships'}
              className={`plans__tab ${activeTab === 'memberships' ? 'plans__tab--active' : ''}`}
              onClick={() => setActiveTab('memberships')}
            >
              Planes Mensuales y Ahorro
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'short'}
              className={`plans__tab ${activeTab === 'short' ? 'plans__tab--active' : ''}`}
              onClick={() => setActiveTab('short')}
            >
              Pases Cortos (Día · Semana · Quincena)
            </button>
          </div>
        </div>

        <div className={`plans__grid ${activeTab === 'memberships' ? 'plans__grid--four' : 'plans__grid--three'}`}>
          {visiblePlans.map((plan, i) => (
            <div
              key={plan.id}
              className={`plans__card ${plan.featured ? 'plans__card--featured' : ''} reveal visible`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {plan.badge && (
                <div className="plans__card-badge">{plan.badge}</div>
              )}
              <div className="plans__card-header">
                <h3 className="plans__card-name">{plan.name}</h3>
                <div className="plans__card-price">
                  <span className="plans__card-currency">$</span>
                  <span className="plans__card-amount">{plan.price}</span>
                  <span className="plans__card-period">{plan.period}</span>
                </div>

                {plan.mathTitle && (
                  <div className="plans__card-math">
                    <strong>({plan.mathTitle})</strong>
                    {plan.mathNote && <span>{plan.mathNote}</span>}
                  </div>
                )}
              </div>

              <ul className="plans__card-features">
                {plan.features?.map((feature, idx) => (
                  <li key={idx} className="plans__card-feature">
                    <span className="plans__card-feature-icon">{checkIcon}</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(plan.whatsappMsg || 'Hola Voltag! Quiero información sobre el plan ' + plan.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'} plans__card-cta`}
              >
                {plan.ctaText || 'Consultar'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .plans {
          background: var(--dark);
          padding: 80px 0;
        }

        .plans__header {
          margin-bottom: 44px;
          text-align: center;
        }

        .plans__header .section-subtitle {
          margin-left: auto;
          margin-right: auto;
        }

        .plans__tabs {
          display: inline-flex;
          gap: 6px;
          margin-top: 28px;
          padding: 6px;
          border-radius: var(--radius-pill);
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-subtle);
          flex-wrap: wrap;
          justify-content: center;
        }

        .plans__tab {
          background: transparent;
          border: none;
          border-radius: var(--radius-pill);
          color: var(--gray-light);
          font-family: var(--font-heading);
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          padding: 11px 22px;
          cursor: pointer;
          transition: all 0.25s var(--transition);
        }

        .plans__tab--active {
          background: linear-gradient(135deg, #eb212b 0%, #be1119 100%);
          color: var(--white-pure);
          box-shadow: 0 6px 20px rgba(225, 29, 38, 0.35);
        }

        .plans__grid {
          display: grid;
          gap: 24px;
          align-items: stretch;
        }

        .plans__grid--three {
          grid-template-columns: repeat(3, 1fr);
        }

        .plans__grid--four {
          grid-template-columns: repeat(4, 1fr);
        }

        .plans__card {
          background: linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, var(--dark-card) 100%);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 36px 26px;
          position: relative;
          box-shadow: var(--card-shadow);
          transition: all 0.35s var(--transition);
          display: flex;
          flex-direction: column;
        }

        .plans__card:hover {
          transform: translateY(-6px);
          border-color: var(--border-bright);
          box-shadow: var(--card-shadow-hover);
        }

        .plans__card--featured {
          background: linear-gradient(180deg, rgba(225, 29, 38, 0.14) 0%, var(--dark-card) 65%);
          border-color: rgba(225, 29, 38, 0.75);
          box-shadow: 0 18px 46px rgba(225, 29, 38, 0.22);
          z-index: 2;
        }

        .plans__card-badge {
          position: absolute;
          top: 14px;
          right: 16px;
          background: linear-gradient(135deg, #eb212b 0%, #be1119 100%);
          padding: 5px 12px;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--white-pure);
        }

        .plans__card-header {
          margin-bottom: 28px;
        }

        .plans__card-name {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gray);
          margin-bottom: 12px;
        }

        .plans__card-price {
          display: flex;
          align-items: baseline;
          gap: 2px;
        }

        .plans__card-currency {
          font-family: var(--font-heading);
          font-size: 1.2rem;
          color: var(--red);
          font-weight: 700;
        }

        .plans__card-amount {
          font-family: var(--font-display);
          font-size: 3rem;
          color: var(--white);
          line-height: 1;
        }

        .plans__card-period {
          font-family: var(--font-heading);
          font-size: 0.78rem;
          color: var(--gray);
          margin-left: 4px;
        }

        .plans__card-math {
          background: rgba(212,25,32,0.06);
          border-left: 2px solid var(--red);
          padding: 10px 12px;
          margin-top: 14px;
          text-align: left;
        }

        .plans__card-math strong {
          font-size: 0.9rem;
          color: var(--red);
          display: block;
          margin-bottom: 2px;
        }

        .plans__card-math span {
          font-size: 0.74rem;
          color: var(--gray-light);
          display: block;
          font-style: italic;
        }

        .plans__card-features {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 32px;
          padding: 0;
          list-style: none;
          flex: 1;
        }

        .plans__card-feature {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.86rem;
          color: var(--gray-light);
          text-align: left;
          line-height: 1.45;
        }

        .plans__card-feature-icon {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .plans__card-cta {
          text-decoration: none;
          width: 100%;
          justify-content: center;
          margin-top: auto;
        }

        @media (max-width: 1120px) {
          .plans__grid--four {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 900px) {
          .plans__grid--three,
          .plans__grid--four {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .plans__card--featured {
            order: -1;
          }
        }
      `}</style>
    </section>
  );
}
