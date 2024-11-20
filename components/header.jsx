import Link from 'next/link';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.topNav}>
        <div style={styles.logoContainer}>
          <Link href="/" style={styles.logoText}>Logo</Link>
        </div>
        <div style={styles.authLinks}>
          <Link href="/signin" style={styles.authLink}>
            <span role="img" aria-label="sign-in">🔒</span> SIGN IN
          </Link>
          <Link href="/signup" style={styles.authLink}>
            <span role="img" aria-label="sign-up">📝</span> SIGN UP
          </Link>
        </div>
      </div>
      <nav style={styles.navLinks}>
        <Link href="/iphone-cases" style={styles.navLink}>iPhone cases</Link>
        <Link href="/ipad-cases" style={styles.navLink}>iPad cases</Link>
        <Link href="/samsung-cases" style={styles.navLink}>Cases for Samsung</Link>
        <Link href="/collections" style={styles.navLink}>Collections</Link>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#fff',
    borderBottom: '1px solid #ddd',
    padding: '10px 20px',
    position: 'sticky',
    top: 0,
    width: '100%',
    zIndex: 1000,
  },
  topNav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoContainer: {
    textAlign: 'center',
    flexGrow: 1,
  },
  logoText: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    textDecoration: 'none',
  },
  authLinks: {
    display: 'flex',
    gap: '20px',
  },
  authLink: {
    color: '#333',
    textDecoration: 'none',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  navLinks: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '10px',
  },
  navLink: {
    color: '#007bff',
    textDecoration: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
  }
};

export default Header;
