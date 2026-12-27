import { Link } from 'react-router-dom';
import './assets/styles.css';

const columns = {
  Explore: [['Shop', '/customerhome'], ['My orders', '/orders'], ['Cart', '/UserCartPage']],
  Company: [['About Us', '/about'], ['Contact', '/contact']],
  Legal: [['Terms of Service', '/terms'], ['Privacy Policy', '/privacy']],
};

export function Footer() {
  return (
    <footer className="footer">
      <div className="hx-foot">
        <div><h3>VISTORA</h3><p>Your one-stop shop for all your needs</p></div>
        {Object.entries(columns).map(([title, links]) => (
          <nav key={title}><h4>{title}</h4>{links.map(([t, u]) => <Link key={u} to={u} onClick={() => window.scrollTo(0, 0)}>{t}</Link>)}</nav>
        ))}
      </div>
      <button type="button" className="hx-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑ Back to top</button>
      <p className="hx-copy">© 2026 VISTORA. All rights reserved.</p>
    </footer>
  );
}
