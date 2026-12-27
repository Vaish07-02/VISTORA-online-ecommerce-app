import { useState } from 'react';
import { Link } from 'react-router-dom';

const sizes = { laptop: 1280, mobile: 390 };

export function HeaderTools() {
  const [view, setView] = useState('desktop');
  if (window.self !== window.top) return null; // hidden inside the preview
  return (
    <div className="hx-tools">
      <details className="hx-explore-menu">
        <summary>Explore ▾</summary>
        <nav>
          <Link to="/customerhome">Shop</Link><Link to="/orders">My orders</Link><Link to="/UserCartPage">Cart</Link>
          <Link to="/about">About us</Link><Link to="/contact">Contact</Link>
        </nav>
      </details>
      <div className="hx-views" role="group" aria-label="Preview size">
        {['desktop', 'laptop', 'mobile'].map((v) => (
          <button type="button" key={v} className={view === v ? 'on' : ''} onClick={() => setView(v)}>
            {{ desktop: '🖥️', laptop: '💻', mobile: '📱' }[v]} <span>{v}</span>
          </button>
        ))}
      </div>
      {view !== 'desktop' && (
        <div className="hx-preview">
          <button type="button" onClick={() => setView('desktop')}>✕ Close {view} view</button>
          <iframe title={`${view} view`} src={window.location.href} style={{ width: sizes[view] }} />
        </div>
      )}
    </div>
  );
}
