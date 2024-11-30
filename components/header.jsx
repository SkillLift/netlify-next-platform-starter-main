import Link from 'next/link';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <nav style={styles.nav}>
          <div style={styles.navLinks}>
            <Link href="/" style={styles.navLink}>Home</Link>
            <Link href="/blog" style={styles.navLink}>Blog</Link>
            <Link href="/deals" style={styles.navLink}>Deals</Link>
            <Link href="/featured" style={styles.navLink}>Featured</Link>
            <Link href="/freebies" style={styles.navLink}>Freebies</Link>
          </div>
          <div style={styles.authButtons}>
            <Link href="/signup" style={styles.registerButton}>Register</Link>
            <Link href="/signin" style={styles.loginButton}>Log in</Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#136d60', // Dark green background
    borderBottom: '1px solid #0f5a4f',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    padding: '10px 0', // Space for the header
  },
  container: {
    maxWidth: '1200px', // Limit header width
    margin: '0 auto', // Center the header
    padding: '0 20px', // Add padding for smaller screens
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navLinks: {
    display: 'flex',
    gap: '30px', // Increased spacing for better readability
  },
  navLink: {
    color: '#fff',
    textDecoration: 'none',
    fontWeight: '500',
    fontSize: '16px', // Larger font for better visibility
    transition: 'color 0.3s, background-color 0.3s',
    padding: '5px 10px', // Padding for hover highlight
    borderRadius: '4px', // Rounded effect
  },
  authButtons: {
    display: 'flex',
    gap: '15px', // Increased gap between buttons
  },
  registerButton: {
    backgroundColor: '#8ccdc1', // Light green
    color: '#fff',
    textDecoration: 'none',
    fontWeight: 'bold',
    padding: '10px 20px', // Larger button size
    borderRadius: '5px',
    fontSize: '16px', // Bigger text for Register button
    transition: 'background-color 0.3s, transform 0.2s',
  },
  loginButton: {
    backgroundColor: '#fff',
    color: '#136d60',
    textDecoration: 'none',
    fontWeight: 'bold',
    padding: '10px 20px', // Larger button size
    borderRadius: '5px',
    fontSize: '16px', // Bigger text for Log in button
    border: '1px solid #8ccdc1',
    transition: 'background-color 0.3s, color 0.3s, transform 0.2s',
  },
  // Hover Effects
  ':hover': {
    navLink: {
      backgroundColor: '#8ccdc1', // Highlight on hover
      color: '#fff', // White text on hover
    },
    registerButton: {
      backgroundColor: '#76b5a5', // Darker green on hover
      transform: 'scale(1.05)', // Slight zoom effect
    },
    loginButton: {
      backgroundColor: '#f7f7f7', // Light gray on hover
      color: '#0f5a4f', // Slightly darker text
      transform: 'scale(1.05)', // Slight zoom effect
    },
  },
};

export default Header;
