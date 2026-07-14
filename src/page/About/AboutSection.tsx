import './AboutSection.css'
import { info } from '../../assets/content';
import { useState } from 'react';

export function AboutSection() {

  const [numSection, setNumSection] = useState(0);

  return (
    <section className='about-section'>

      <div className='img-container'>
        <img src={info[numSection].image} alt="about-images" />
      </div>

      <div className='about-right-container'>

        <div className='about-buttons-container'>

          <button onClick={() => {setNumSection(0)}} className={`history-button 
            ${numSection === 0 ? 'selected-button' : ''}`}>
            History
          </button>

          <button onClick={() => {setNumSection(1)}} className={`vision-button
            ${numSection === 1 ? 'selected-button' : ''}`}>
            Vision
          </button>

          <button onClick={() => {setNumSection(2)}} className={`goals-button
            ${numSection === 2 ? 'selected-button' : ''}`}>
            Goals
          </button>

        </div>

        <div className='info-container'>

          <h2 className='info-title'>{info[numSection].title}</h2>

          <p className='info'>
            {info[numSection].description}
          </p>

          {numSection === 1 
          
          ? <ul>
              {info.map((item) => {
                return item.more.map((ingredient, index) => {
                  return <li key={index} className='ingredient'>
                    {ingredient}
                  </li>
                })
              })}
            </ul>
            
          : ''}
          

        </div>

      </div>

    </section>
  );
}