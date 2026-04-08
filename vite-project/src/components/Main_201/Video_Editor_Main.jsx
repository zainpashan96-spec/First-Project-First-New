import React from 'react'
import './Video_Editor_Main.css';

const VideoEditorMain = () => {
  return (
    <div className='main'>
      
      <div className='video_section_header'>
        <h1>Video Editor</h1>
        <p>Timeline-based editing</p>
      </div>

      <div className='video_editor_container'>

        <div className='video_editor'>
          <div className='video_editor_icon'>🎬</div>
          <p>Video Preview</p>
          <p>Drag media here or use timeline below</p>
        </div>

        <div className='range_container'>
          <div>
            <img src="" alt="" />
          </div>
          <input type="range" name="" id="" />
          <p>00:00 / 05:32</p>
          <div>
            <img src="" alt="" />
          </div>
        </div>

        <div className='timeline_main_container'>
          <h3 className='timeline_heading'>Timeline</h3>

          <div className='timeline_container'>

            <div className='timeline_box timeline_box_btns'>
              <div className='timeline_item'>Intro</div>
              <div className='timeline_item'>Main Content</div>
              <div className='timeline_item'>Reveal</div>
              <div className='timeline_item'>Outro</div>
            </div>
            <div className='timeline_box'>
              <div className='voice_narration_container'>
                Voice Narration
              </div>
            </div>
            <div className='timeline_box'>
              <div className='music_container'>
                Background Music
              </div>
            </div>

          </div>
        </div>

        <div className='button_container'>
         <button className='video_editing_btn'>
          <div className='video_editing_icon'>🎞️</div>
          <p>TRANSITIONS</p>
         </button>
         <button className='video_editing_btn'>
           <div className='video_editing_icon'>✨</div>
          <p>EFFECTS</p>
         </button>
         <button className='video_editing_btn'>
           <div className='video_editing_icon'>📝</div>
          <p>SUBTITLES</p>
         </button>
         <button className='video_editing_btn'>
           <div className='video_editing_icon'>🎨</div>
          <p>COLOR GRADE</p>
         </button>
         <button className='video_editing_btn primary_btn'>
           <div className='video_editing_icon'>🎬</div>
          <p>EXPORT VIDEO</p>
         </button>
        </div>
      </div>



    </div>
  )
}

export default VideoEditorMain;
