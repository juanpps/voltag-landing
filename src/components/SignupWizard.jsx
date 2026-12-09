import { useState, useEffect } from 'react';

const WHATSAPP_NUMBER = typeof import.meta !== 'undefined'
  ? (import.meta.env?.PUBLIC_WHATSAPP_NUMBER || '573180046952')
  : '573180046952';

const GOALS = [
  'Empezar desde cero',
  'Bajar de peso',
  'Ganar masa muscular',
  'Entrenar en pareja',
];

const PLANS = [
  'Mensual $69K (Más Popular)',
  'Pase Diario $10K',
  'Plan Pareja $65K c/u',
  'Semestre $350K (Ahorro)',
  'Quiero conocer primero',
];

export default function SignupWizard() {
  const [isOpen, setIsOpen] = useState(false);
  const [nombre, setNombre] = useState('');
  const [objetivo, setObjetivo] = useState('Empezar desde cero');
  const [plan, setPlan] = useState('Mensual $69K (Más Popular)');
  const [error, setError] = useState('');

  useEffect(() => {
    const handler = () => {
      setIsOpen(true);
      setError('');
    };
    window.addEventListener('open-signup-wizard', handler);
    return () => window.removeEventListener('open-signup-wizard', handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const submit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) {
      setError('Escribe tu nombre para saludarte por WhatsApp');
      return;
    }

    const msg =
      `¡Hola Voltag Gym! ⚡ Soy ${nombre.trim()}.\n` +
      `🎯 Mi objetivo: ${objetivo}\n` +
      `💳 Me interesa: ${plan}\n\n` +
      `Quiero información para empezar ($0 matrícula).`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
    setNombre('');
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={() => setIsOpen(false)}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(8px)',
        }}
      />

      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: '#0a0a0a',
          border: '1px solid rgba(212,25,32,0.4)',
          animation: 'wizardIn 0.3s ease-out',
        }}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar"
          style={{
            position: 'absolute',
            top: '14px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: '#888',
            fontSize: '1.8rem',
            cursor: 'pointer',
            lineHeight: 1,
          }}
        >
          ×
        </button>

        <div style={{ padding: '28px 28px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '3px',
              textTransform: 'uppercase',
              color: '#d41920',
              marginBottom: '6px',
            }}
          >
            ⚡ $0 Matrícula · Sin Permanencia
          </div>
          <h2
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: '2.1rem',
              color: '#f5f5f5',
              lineHeight: 1.05,
              margin: 0,
            }}
          >
            Empieza En 30 Segundos
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#aaa', marginTop: '6px', lineHeight: 1.5 }}>
            Cuéntanos qué buscas y te atendemos directo por WhatsApp para que entrenes hoy mismo.
          </p>
        </div>

        <div style={{ padding: '24px 28px 28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label
              htmlFor="express-name"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#ccc',
                display: 'block',
                marginBottom: '8px',
              }}
            >
              Tu Nombre <span style={{ color: '#e63946' }}>*</span>
            </label>
            <input
              id="express-name"
              type="text"
              autoFocus
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                if (error) setError('');
              }}
              placeholder="Ej: Laura o Andrés"
              style={{
                width: '100%',
                padding: '14px 16px',
                background: '#141414',
                border: `1px solid ${error ? '#e63946' : 'rgba(255,255,255,0.14)'}`,
                color: '#fff',
                fontFamily: "'Barlow', sans-serif",
                fontSize: '0.98rem',
                outline: 'none',
              }}
            />
            {error && <div style={{ color: '#e63946', fontSize: '0.78rem', marginTop: '6px' }}>{error}</div>}
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#ccc',
                marginBottom: '8px',
              }}
            >
              ¿Cuál es tu objetivo?
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {GOALS.map((g) => (
                <button
                  type="button"
                  key={g}
                  onClick={() => setObjetivo(g)}
                  style={{
                    padding: '10px 12px',
                    background: objetivo === g ? 'rgba(212,25,32,0.18)' : '#141414',
                    border: `1px solid ${objetivo === g ? '#d41920' : 'rgba(255,255,255,0.1)'}`,
                    color: objetivo === g ? '#fff' : '#aaa',
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: objetivo === g ? 600 : 400,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.8rem',
                fontWeight: 700,
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                color: '#ccc',
                marginBottom: '8px',
              }}
            >
              ¿Qué plan te llama la atención?
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {PLANS.map((p) => (
                <button
                  type="button"
                  key={p}
                  onClick={() => setPlan(p)}
                  style={{
                    padding: '8px 12px',
                    background: plan === p ? 'rgba(212,25,32,0.18)' : '#141414',
                    border: `1px solid ${plan === p ? '#d41920' : 'rgba(255,255,255,0.1)'}`,
                    color: plan === p ? '#fff' : '#aaa',
                    fontFamily: "'Barlow', sans-serif",
                    fontSize: '0.8rem',
                    fontWeight: plan === p ? 600 : 400,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '15px 24px',
              background: '#25d366',
              border: 'none',
              color: '#fff',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 700,
              fontSize: '0.95rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Continuar por WhatsApp
          </button>

          <p style={{ fontSize: '0.74rem', color: '#777', textAlign: 'center', margin: '-6px 0 0' }}>
            Te respondemos rápido. Tus datos están protegidos bajo nuestra{' '}
            <a href="/privacy" style={{ color: '#aaa', textDecoration: 'underline' }}>Política de Privacidad</a>.
          </p>
        </div>

        <style>{`
          @keyframes wizardIn {
            from { opacity: 0; transform: translateY(20px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }
        `}</style>
      </form>
    </div>
  );
}
