import './Title.css'

export function Title(){
  return(
    <>
      <div className='page-title-container'>

        <h1 className='page-title'>about</h1>

        <button className='navbar-button'>
          <img src="https://cdn-icons-png.flaticon.com/512/9918/9918636.png" alt="hamburger-img" />
        </button>

      </div>

      <p className='page-desc'>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, sunt nostrum cum provident deserunt architecto. Fugiat facilis consequatur dolor aliquid facere, illo,         
      </p>
    </>
  );
}