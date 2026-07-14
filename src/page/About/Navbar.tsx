import './Navbar.css'

interface Props{
  isNavbar: boolean;
}

export function Navbar({isNavbar} : Props){

  return(
    <nav className={`navbar ${isNavbar ? 'is-hidden' : ''}`}>
      <a className='about-link' href="Nothing.tsx">About</a>
      <a className='nothing-link' href="">NothingHere</a>
    </nav>
  );
}