const shoes = [
  {
    name: 'Nike Air Zoom Pegasus 41',
    tagline: 'Everyday responsive cushioning',
    price: '$140',
    color: '#ff432f',
    image: '/images/pegasus.png'
  },
  {
    name: 'Nike Metcon 9',
    tagline: 'Stability for your strongest lifts',
    price: '$150',
    color: '#2f9bff',
    image: '/images/metcon.png'
  },
  {
    name: 'Nike ZoomX Vaporfly 3',
    tagline: 'Race-day speed unlocked',
    price: '$260',
    color: '#15d191',
    image: '/images/vaporfly.png'
  }
];

const stories = [
  {
    title: 'Road to Paris',
    copy: 'Go behind the scenes with the athletes reimagining speed on the biggest stage in sports.',
    action: 'Watch Now'
  },
  {
    title: 'Nike Running Clubs',
    copy: 'Join weekly sessions in your city and get the coaching and community you need to stay consistent.',
    action: 'Find a Club'
  },
  {
    title: 'Move to Zero',
    copy: 'We are on the journey to zero carbon and zero waste to help protect the future of sport.',
    action: 'Explore'
  }
];

export default function Home() {
  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logoRow}>
          <div style={styles.swoosh}>NIKE</div>
          <nav style={styles.nav}>
            {['New & Featured', 'Men', 'Women', 'Kids', 'Sale'].map(item => (
              <a key={item} href="#" style={styles.navLink}>
                {item}
              </a>
            ))}
          </nav>
          <div style={styles.actions}>
            <button style={{ ...styles.actionButton, borderColor: 'transparent' }}>Join Us</button>
            <button style={styles.actionButton}>Sign In</button>
          </div>
        </div>
        <div style={styles.hero}>
          <div style={styles.heroCopy}>
            <p style={styles.overline}>AIR MAX PULSE</p>
            <h1 style={styles.heading}>Move the City Forward</h1>
            <p style={styles.subheading}>
              Built with a breathable textile upper, all-day Air cushioning, and bold energy return to keep you
              moving from sunrise runs to late-night sessions.
            </p>
            <div style={styles.ctaRow}>
              <button style={{ ...styles.primaryCta, backgroundColor: 'var(--white)', color: 'var(--black)' }}>
                Shop Now
              </button>
              <button style={styles.primaryCta}>Explore Story</button>
            </div>
          </div>
          <div style={styles.heroCard}>
            <div style={styles.heroBadge}>NEW RELEASE</div>
            <div style={styles.heroShoe}>
              <div style={styles.heroGradient} />
              <img
                src="https://images.unsplash.com/photo-1542293787938-4d2226c0520a?auto=format&fit=crop&w=900&q=80"
                alt="Nike Air Max Pulse"
                style={styles.heroImage}
              />
            </div>
            <div style={styles.heroDetails}>
              <div>
                <h2 style={styles.heroTitle}>Air Max Pulse</h2>
                <p style={styles.heroDesc}>Modern cushioning tuned for the tempo of the city.</p>
              </div>
              <button style={{ ...styles.primaryCta, padding: '0.75rem 1.6rem' }}>Add to Bag</button>
            </div>
          </div>
        </div>
      </header>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Spotlight Footwear</h2>
          <a href="#" style={styles.sectionLink}>
            View All Drops ↗
          </a>
        </div>
        <div style={styles.cardGrid}>
          {shoes.map(shoe => (
            <article key={shoe.name} style={{ ...styles.card, borderColor: shoe.color }}>
              <div style={styles.cardBadge}>Featured</div>
              <h3 style={styles.cardTitle}>{shoe.name}</h3>
              <p style={styles.cardCopy}>{shoe.tagline}</p>
              <div style={styles.cardPriceRow}>
                <span>{shoe.price}</span>
                <button style={{ ...styles.primaryCta, padding: '0.6rem 1.4rem' }}>Shop</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.sectionTitle}>Stories from the Swoosh</h2>
          <a href="#" style={styles.sectionLink}>
            Fuel Your Motivation ↗
          </a>
        </div>
        <div style={styles.storyGrid}>
          {stories.map(story => (
            <article key={story.title} style={styles.storyCard}>
              <h3 style={styles.storyTitle}>{story.title}</h3>
              <p style={styles.storyCopy}>{story.copy}</p>
              <a href="#" style={styles.storyAction}>
                {story.action}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section style={{ ...styles.section, paddingBottom: '6rem' }}>
        <div style={styles.communityCard}>
          <div>
            <p style={styles.overline}>NIKE MEMBERSHIP</p>
            <h2 style={{ ...styles.sectionTitle, marginBottom: '1rem' }}>Unlock the best of Nike</h2>
            <p style={styles.sectionCopy}>
              Exclusive drops, expert coaching, and community events tailored to your goals. Join the membership that
              moves sport forward.
            </p>
          </div>
          <div style={styles.ctaRow}>
            <button style={{ ...styles.primaryCta, backgroundColor: 'var(--white)', color: 'var(--black)' }}>
              Become a Member
            </button>
            <button style={styles.primaryCta}>Download the App</button>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <div style={styles.footerLinks}>
          <div>
            <h4 style={styles.footerHeading}>Help</h4>
            <ul style={styles.footerList}>
              <li><a href="#">Order Status</a></li>
              <li><a href="#">Shipping & Delivery</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 style={styles.footerHeading}>About Nike</h4>
            <ul style={styles.footerList}>
              <li><a href="#">News</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Purpose</a></li>
            </ul>
          </div>
          <div>
            <h4 style={styles.footerHeading}>Social</h4>
            <ul style={styles.footerList}>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <p style={styles.footerCopy}>© {new Date().getFullYear()} Nike, Inc. All Rights Reserved.</p>
      </footer>
    </main>
  );
}

const styles = {
  page: {
    padding: '2rem clamp(1.5rem, 4vw, 4rem)',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
    paddingTop: '1rem'
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.5rem'
  },
  swoosh: {
    fontWeight: 700,
    letterSpacing: '0.4rem',
    fontSize: '1.4rem'
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
    flexWrap: 'wrap'
  },
  navLink: {
    fontSize: '0.95rem',
    textTransform: 'uppercase',
    letterSpacing: '0.08rem',
    color: 'var(--gray)'
  },
  actions: {
    display: 'flex',
    gap: '0.75rem'
  },
  actionButton: {
    padding: '0.45rem 1rem',
    borderRadius: '999px',
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'transparent',
    color: 'var(--white)',
    cursor: 'pointer',
    fontWeight: 600,
    letterSpacing: '0.02rem'
  },
  hero: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2.5rem',
    alignItems: 'center'
  },
  heroCopy: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem'
  },
  overline: {
    letterSpacing: '0.3rem',
    textTransform: 'uppercase',
    fontSize: '0.75rem',
    color: 'rgba(255,255,255,0.6)'
  },
  heading: {
    fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
    fontWeight: 700,
    margin: 0
  },
  subheading: {
    fontSize: '1.05rem',
    lineHeight: 1.6,
    color: 'rgba(255,255,255,0.75)'
  },
  ctaRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  primaryCta: {
    padding: '0.8rem 1.8rem',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.08)',
    color: 'var(--white)',
    border: '1px solid rgba(255,255,255,0.2)',
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem',
    letterSpacing: '0.04rem'
  },
  heroCard: {
    position: 'relative',
    padding: '2rem',
    borderRadius: '1.8rem',
    background: 'rgba(15,19,26,0.65)',
    border: '1px solid rgba(255,255,255,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    backdropFilter: 'blur(16px)'
  },
  heroBadge: {
    alignSelf: 'flex-start',
    padding: '0.4rem 1rem',
    borderRadius: '999px',
    border: '1px solid rgba(255,255,255,0.22)',
    fontSize: '0.75rem',
    letterSpacing: '0.2rem',
    textTransform: 'uppercase'
  },
  heroShoe: {
    position: 'relative',
    height: '200px'
  },
  heroGradient: {
    position: 'absolute',
    inset: '10% 5%',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(255,67,47,0.7), rgba(15,19,26,0))',
    filter: 'blur(35px)'
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '1.2rem',
    zIndex: 2,
    position: 'relative',
    boxShadow: '0 25px 60px rgba(0,0,0,0.45)'
  },
  heroDetails: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem'
  },
  heroTitle: {
    margin: 0,
    fontSize: '1.4rem'
  },
  heroDesc: {
    margin: 0,
    color: 'rgba(255,255,255,0.7)',
    fontSize: '0.95rem'
  },
  section: {
    marginTop: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.8rem'
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem'
  },
  sectionTitle: {
    margin: 0,
    fontSize: 'clamp(1.8rem, 3vw, 2.4rem)'
  },
  sectionLink: {
    fontSize: '0.9rem',
    letterSpacing: '0.08rem',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.6)'
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem'
  },
  card: {
    padding: '1.8rem',
    borderRadius: '1.4rem',
    background: 'rgba(15,19,26,0.55)',
    border: '1px solid rgba(255,255,255,0.08)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  cardBadge: {
    alignSelf: 'flex-start',
    padding: '0.3rem 0.8rem',
    borderRadius: '999px',
    background: 'rgba(255,255,255,0.08)',
    fontSize: '0.7rem',
    letterSpacing: '0.18rem',
    textTransform: 'uppercase'
  },
  cardTitle: {
    margin: 0,
    fontSize: '1.2rem'
  },
  cardCopy: {
    margin: 0,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 1.5
  },
  cardPriceRow: {
    marginTop: 'auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontWeight: 600
  },
  storyGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '1.5rem'
  },
  storyCard: {
    padding: '1.8rem',
    borderRadius: '1.4rem',
    background: 'linear-gradient(145deg, rgba(255,67,47,0.25), rgba(15,19,26,0.6))',
    border: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  storyTitle: {
    margin: 0,
    fontSize: '1.3rem'
  },
  storyCopy: {
    margin: 0,
    color: 'rgba(255,255,255,0.72)',
    lineHeight: 1.6
  },
  storyAction: {
    marginTop: 'auto',
    fontWeight: 600,
    letterSpacing: '0.08rem',
    textTransform: 'uppercase'
  },
  communityCard: {
    padding: '2.5rem',
    borderRadius: '2rem',
    background: 'linear-gradient(135deg, rgba(255,255,255,0.12), rgba(15,19,26,0.85))',
    border: '1px solid rgba(255,255,255,0.12)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
  },
  sectionCopy: {
    margin: 0,
    color: 'rgba(255,255,255,0.72)',
    lineHeight: 1.6,
    maxWidth: '520px'
  },
  footer: {
    borderTop: '1px solid rgba(255,255,255,0.08)',
    padding: '3rem 0',
    marginTop: '4rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },
  footerLinks: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '1.5rem'
  },
  footerHeading: {
    margin: 0,
    fontSize: '0.9rem',
    letterSpacing: '0.2rem',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.6)'
  },
  footerList: {
    listStyle: 'none',
    margin: '0.8rem 0 0',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '0.9rem'
  },
  footerCopy: {
    margin: 0,
    color: 'rgba(255,255,255,0.45)',
    fontSize: '0.8rem'
  }
};
