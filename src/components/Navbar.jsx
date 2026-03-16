import { Link } from 'react-router-dom';

function Navbar({ playing, toggleMusic }) {
  return (
    <nav className="navbar">
      <Link to="/" style={{textDecoration: 'none'}}>
        <h1 className="nav-logo">Jegan's 22nd 🎮</h1>
      </Link>
      <ul className="nav-links">
        <li>
          <button className="music-btn" onClick={toggleMusic}>
            {playing ? '⏸' : '▶'} BIRTHDAY TRACK
          </button>
        </li>
        <li><Link to="/">Subscription</Link></li>
        <li><Link to="/roast">Roast</Link></li>
        <li><Link to="/note">Note</Link></li>
        <li><Link to="/wish">Wish</Link></li>
        
      </ul>
    </nav>
  );
}

export default Navbar;