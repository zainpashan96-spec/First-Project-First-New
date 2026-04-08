import React from 'react'
import './Thumbnail_Maker_Main.css';

const ThumbnailMakerMain = () => {
  return (
    <div className='thumbnail'>

      <div className='thumbnail_section_header'>
        <h1>Thumbnail Maker</h1>
        <p>Create CTR-optimized thumbnails</p>
      </div>

      <div className="thumbnail_container">

        <div className='thumbnail_maker'>
          <div className='thumbnail_maker_icon'>🖼️</div>
          <p>Thumbnail Canvas</p>
          <p>1280 x 720 px</p>
        </div>


        <form action="" id='thumbnail_form'>
          <label htmlFor="Main_Text" className='thumbnail_label'>Main Text
          <input type="text" name="" id="Main_text" placeholder='UFO Files Leaked!'/>
          </label>
          <label htmlFor="Subtitle" className='thumbnail_label'>Subtitle
          <input type="text" name="" id="Subtitle" placeholder="You Won't Believe"/>
          </label>
        </form>

        <div className='thumbnail_btn_container'>
         <button className='thumbnail_btn'>
          <div className='thumbnail_btn_icon'>😱</div>
          <p>ADD EMOJI</p>
         </button>
         <button className='thumbnail_btn'>
           <div className='thumbnail_btn_icon'>➡️</div>
          <p>ADD ARROW</p>
         </button>
         <button className='thumbnail_btn'>
           <div className='thumbnail_btn_icon'>🤖</div>
          <p>AI OPTIMIZE</p>
         </button>
         <button className='thumbnail_btn primary_btn'>
           <div className='thumbnail_btn_icon'>💾</div>
          <p>EXPORT PNG</p>
         </button>
        </div>



      </div>

    </div>
  )
}

export default ThumbnailMakerMain;