const tiles = [['Mobiles', '01'], ['Shirts', '02'], ['Pants', '03'], ['Accessories', '04']];

export function HexaBanner({ onPick }) {
  return (
    <section className="hx-banner">
      <div className="hx-tile hx-main" style={{ backgroundImage: "url('/hexa/left-banner-image.jpg')" }}>
        <div><h2>Discover More.<br />Shop Smarter.</h2><p>VISTORA – Everything you need, all in one place.</p></div>
      </div>
      {tiles.map(([name, n]) => (
        <button type="button" key={name} className="hx-tile" onClick={() => onPick(name)}
          style={{ backgroundImage: `url('/hexa/baner-right-image-${n}.jpg')` }}>
          <span>{name}<small>Discover more</small></span>
        </button>
      ))}
    </section>
  );
}

export function HexaExtras() {
  return (
    <>
      <section className="hx-explore">
        <div>
          <h2>Explore Our Products</h2>
          <p>Shirts, pants, accessories, mobiles and more, all in one place.</p>
          <p>Add what you like to your cart and pay securely at checkout.</p>
        </div>
        <img src="/hexa/explore-image-01.jpg" alt="" />
        <img src="/hexa/explore-image-02.jpg" alt="" />
        <button type="button" className="hx-promo" aria-label="Shop new arrivals" onClick={() => document.querySelector('.hx-heading')?.scrollIntoView({ behavior: 'smooth' })}>
          <img src="/hexa/new-arrivals.png" alt="New arrivals, up to 50% off" />
        </button>
      </section>
      <section className="hx-social">
        <h2>Social Media</h2>
        <div>{[1, 2, 3, 4, 5, 6].map((n) => <img key={n} src={`/hexa/instagram-0${n}.jpg`} alt="" />)}</div>
      </section>
    </>
  );
}
