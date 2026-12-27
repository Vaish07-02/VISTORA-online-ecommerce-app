import { Link } from 'react-router-dom';
import Logo from './Logo';
import { Footer } from './Footer';

const EMAIL = 'support@example.com'; // change to your real email

function Page({ title, sub, image = 'about-us-page-heading', children }) {
  return (
    <div className="customer-homepage">
      <header className="header hx-top"><Logo /><Link to="/customerhome">← Back to shop</Link></header>
      <div className="hx-hero" style={{ backgroundImage: `url('/hexa/${image}.jpg')` }}><h1>{title}</h1><p>{sub}</p></div>
      <main className="hx-page">{children}</main>
      <Footer />
    </div>
  );
}

const Sections = ({ items }) => items.map(([h, t]) => <section key={h}><h2>{h}</h2><p>{t}</p></section>);

export const About = () => (
  <Page title="About Our Company" sub="Awesome, clean and stylish shopping">
    <div className="hx-split">
      <img src="/hexa/about-left-image.jpg" alt="Shopper" />
      <div><h2>About Us &amp; Our Store</h2><p>VISTORA is an online store for shirts, pants, accessories, mobiles and mobile accessories.</p><p>Browse by category, add items to your cart and check out with Razorpay.</p><Link className="hx-btn" to="/customerhome">Shop now</Link></div>
    </div>
    <div className="hx-cards">{[2, 3].map((n) => <img key={n} src={`/hexa/service-0${n}.jpg`} alt="" />)}</div>
  </Page>
);

export function Contact() {
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message'))}`;
  };
  return (
    <Page title="Contact Us" sub="We are happy to help" image="products-page-heading">
      <div className="hx-split">
        <div><h2>Say hello</h2><p>Questions about an order or a product? Write to us.</p><p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>
        <form onSubmit={send}><input name="name" placeholder="Your name" required /><textarea name="message" rows="5" placeholder="Your message" required /><button className="hx-btn">Open in email app</button></form>
      </div>
    </Page>
  );
}

export const Terms = () => (
  <Page title="Terms of Service" sub="Please read before shopping" image="products-page-heading">
    <Sections items={[['Your account', 'Give accurate details and keep your password private.'], ['Orders and prices', 'Prices are shown in Indian rupees. An order is confirmed after successful payment.'], ['Payments', 'Payments are processed through Razorpay.'], ['Returns and refunds', `To ask about a return or refund, write to ${EMAIL}.`]]} />
  </Page>
);

export const Privacy = () => (
  <Page title="Privacy Policy" sub="How your information is used">
    <Sections items={[['What we collect', 'Your username, email, password, cart and order details.'], ['Why we use it', 'To sign you in, manage your cart and process orders.'], ['Payments', 'Payment details are entered in Razorpay checkout.'], ['Cookies', 'A sign-in cookie keeps you logged in.'], ['Questions', `Write to ${EMAIL}.`]]} />
  </Page>
);
