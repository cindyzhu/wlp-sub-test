import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const isWujie = !!window.__POWERED_BY_WUJIE__;

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h2>WLP Sub Test</h2>
      <p style={{ color: '#666' }}>
        Running in: <strong>{isWujie ? 'wujie sandbox' : 'standalone'}</strong>
      </p>

      <div style={{ marginTop: 16 }}>
        <button
          onClick={() => setCount((c) => c + 1)}
          style={{
            padding: '8px 20px',
            fontSize: 16,
            borderRadius: 6,
            border: '1px solid #ddd',
            cursor: 'pointer',
          }}
        >
          Count: {count}
        </button>
      </div>

      <div
        style={{
          marginTop: 24,
          padding: 16,
          background: '#f5f5f5',
          borderRadius: 8,
          fontSize: 14,
          color: '#333',
        }}
      >
        <p>This is a test sub-application for the Web App Lifecycle Platform.</p>
        <p>If you see this inside the main app, wujie integration is working.</p>
      </div>
    </div>
  );
}
