import './Navbar.css'
import { Link } from 'react-router-dom';

interface Props{
  isNavbar: boolean;
}

export function Navbar({isNavbar} : Props){

  return(
    <nav className={`navbar ${isNavbar ? 'is-hidden' : ''}`}>
      <Link className='about-link' to="/about-tabs-react/">About</Link>
      <Link className='nothing-link' to="/nothing/">NothingHere</Link>
    </nav>
  );
}