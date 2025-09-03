import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Mentify</div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/imagine">Imagine</a></li>
        <li><a href="/chat">Chat Now</a></li>
        <li><a href="/blog">Blog</a></li>
      </ul>
      <button className="contact-button">Contact Us</button>
    </nav>
  );
}

export default Navbar;
