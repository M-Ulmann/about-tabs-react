import { useState } from 'react';
import './About.css';
import { AboutSection } from './AboutSection';
import { Navbar } from './Navbar';
import { Title } from './Title';

export function About(){

  const [isNavbar, setIsNavbar] = useState(false);

  return(
    <>

      <Navbar isNavbar={isNavbar} />

      <Title setIsNavbar={setIsNavbar} isNavbar={isNavbar}/>

      <AboutSection />

    </>
  );
}