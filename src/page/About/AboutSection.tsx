import './AboutSection.css'

export function AboutSection() {
  return (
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
  );
}