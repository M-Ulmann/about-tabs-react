import './About.css';

export function About(){
  return(
    <>
      <nav className="navbar">
        <a className='about-link' href="">About</a>
        <a className='nothing-link' href="">NothingHere</a>
      </nav>

      <div className='page-title-container'>

        <h1 className='page-title'>about</h1>
        
        <button className='navbar-button'>
          <img src="https://cdn-icons-png.flaticon.com/512/9918/9918636.png" alt="hamburger-img" />
        </button>

      </div>


      <p className='page-desc'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, sunt nostrum cum provident deserunt architecto. Fugiat facilis consequatur dolor aliquid facere, illo,         
      </p>

      <section className='about-section'>

        <div className='img-container'>
          <img src="https://images7.alphacoders.com/529/thumb-1920-529285.jpg" alt="about-images" />
        </div>

        <div className='about-right-container'>

          <div className='about-buttons-container'>

            <button className='history-button'>
              History
            </button>

            <button className='vision-button'>
              Vision
            </button>

            <button className='goals-button'>
              Goals
            </button>

          </div>

          <div className='info-container'>

            <h2 className='info-title'>History</h2>

            <p className='info'>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius aperiam, consequuntur ducimus labore voluptas eos provident voluptate perferendis explicabo quis excepturi corporis tempore id architecto repellat, quibusdam nulla deleniti nihil. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate eum expedita mollitia similique, veritatis veniam quos facilis tenetur ullam at quia corrupti autem, doloremque sint libero! Corporis vel debitis cupiditate.
            </p>

          </div>

        </div>

      </section>


    </>
  );
}