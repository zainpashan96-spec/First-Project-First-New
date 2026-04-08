import React from 'react'
import './Create_Video_Main.css';

const CreateVideoMain = () => {
  return (
    <div className='main'>

      <div className='main_section_header'>
        <h1>Create Video</h1>
        <p>Complete production workflow</p>
      </div>


      <div className='first_Box'>

        <div className='box_heading'>
          <h3>📐 Platform & Format</h3>
        </div>

      <div className='box_container'>
        <div className='inner_box'>
          <div className='format_icon'>📺</div>
          <div className='format_box'></div>
          <h2 className='format_size'>16:9</h2>
          <h2>Youtube</h2>
          <p>1920 x 1080 px</p>
        </div>


       <div className='inner_box'>
          <div className='format_icon'>📱</div>
          <div className='format_box format_box_vertical'></div>
          <h2 className='format_size'>9:16</h2>
          <h2>Shorts / TikTok</h2>
          <p>1920 x 1080 px</p>
        </div>


        <div className='inner_box'>
          <div className='format_icon'>📷</div>
          <div className='format_box format_box_square'></div>
          <h2 className='format_size'>1:1</h2>
          <h2>Instagram</h2>
          <p>1920 x 1080 px</p>
        </div>
        </div>

      </div>


      <div className='main_section_header primary_section_header'>
        <div className='step_number step'>1</div>
        <div>
          <h2>Input & Script</h2>
          <p>Research and content creation</p>
        </div>
      </div>

      <div className='second_box'>



        <div className='second_box_card'>

          <div className='card_title'>
           <div className='step_number'>*</div>
            <h2>Topic Selected</h2>
          </div>

          <div className='topic_container'>
            <h2>Dark Psychology Manipulation Tricks</h2>
            <p>Topic ready for script generation</p>
          </div>

          <button className='script_btn'>CHANGE TOPIC</button>
        </div>


        <div className='second_box_card'>

          <div className='card_title'>
            <div className='step_number'>2</div>
            <h2>Script Generation</h2>
          </div>

        <div className='script_container'>
          <div className='script_box'>
            <div>🤖</div>
            <h3>AI Generated</h3>
            <p>Auto-generate script</p>
         </div>
          <div className='script_box'>
            <div>✍️</div>
            <h3>Manual</h3>
            <p>Write your own</p>
         </div>
          <div className='script_box'>
            <div>🔄</div>
            <h3>AI + Edit</h3>
            <p>Generate & customize</p>
         </div>
        </div>

        <button className='script_btn'>
          <img src="" alt="" />
          GENERATE SCRIPT ONLY
        </button>
        </div>
      </div>


      <div className='main_section_header primary_section_header'>
        <div className='step_number step'>2</div>
        <div>
          <h2>Media Production</h2>
          <p>Voice, visuals and music</p>
        </div>
      </div>

      <div className='third_box box'>

        <div className='media_card'>
          <div className='card_title'>
            <div className='step_number'>4</div>
            <h2>Voice Generation</h2>
          </div>

        <form>
          <label htmlFor="drop_down_list">Voice Actor</label>
          <select name="" id="drop_down_list">
            <option value="">Adam (Deep, Mysterious)</option>
            <option value="">Bella (Warm, Engaging)</option>
            <option value="">Charlie (Energetic)</option>
          </select>

          <label htmlFor="Speed_Tone">Speed & Tone</label>
          <input type="range" name="" id="" />

          <button className='btn'>
            <div>🎤</div>
            <p>GENERATE VOICE</p>
          </button>
        </form>
      </div>

        <div className='media_card'>
          <div className='card_title'>
            <div className='step_number'>5</div>
            <h2>Visual Assets</h2>
          </div>
          <form>
          <label htmlFor="Voice_Actor">Voice Actor</label>
          <select name="" id="Voice_Actor">
            <option value="">AI + Stock Mix (Recommended)</option>
            <option value="">AI Generated Only</option>
            <option value="">AI Stock Only</option>
          </select>

          <label htmlFor="Visual_Style">Visual Style</label>
          <select name="" id="Visual_Style">
            <option value="">Dark & Mysterious</option>
            <option value="">Cinematic</option>
            <option value="">Documentary</option>
          </select>

          <button className='btn'>
            <div>🎨</div>
            <p>GENERATE VISUALS</p>
          </button>
        </form>
        </div>
        <div className='media_card'>
           <div className='card_title'>
            <div className='step_number'>6</div>
            <h2>Music & Effects</h2>
          </div>
          <form>
          <label htmlFor="Voice_Actor">Voice Actor</label>
          <select name="" id="Voice_Actor">
            <option value="">Youtube Audio Library (Free)</option>
            <option value="">Epidemic Sound (Premium)</option>
            <option value="">AI Generated</option>
          </select>

          <label htmlFor="Visual_Style">Visual Style</label>
          <select name="" id="Visual_Style">
            <option value="">Dark & Mysterious</option>
            <option value="">Epic & Intense</option>
            <option value="">Horror & Suspence</option>
          </select>

          <button className='btn'>
            <div>🎵</div>
            <p>SELECT MUSIC</p>
          </button>
        </form>
        </div>

      </div>

       <div className='main_section_header primary_section_header'>
        <div className='step_number step'>3</div>
        <div>
          <h2>Output & Publishing</h2>
          <p>Finalize and upload</p>
        </div>
      </div>

       <div className='fourth_box box'>

        <div className='publish_card'>
          <div className='card_title'>
            <div className='step_number'>6</div>
            <h2>Video Editing</h2>
          </div>
          <p className='publish_para'>All assets ready for editing</p>
           <button className='btn'>
            <div>✂️</div>
            <p>OPEN VIDEO EDITOR</p>
          </button>
        </div>

        <div className='publish_card'>
          <div className='card_title'>
            <div className='step_number'>7</div>
            <h2>Thumbnail</h2>
          </div>
          <p className='publish_para'>Create CTR-optimized thumbnail</p>
          <button className='btn'>
            <div>🖼️</div>
            <p>CREATE THUMBNAIL</p>
          </button>
        </div>

        <div className='publish_card'>
          <div className='card_title'>
            <div className='step_number'>8</div>
            <h2>Schedule & Upload</h2>
          </div>
          <label htmlFor="Upload_Time" id='upload_label'>Upload Time
          <select name="" id="Upload_Time">
            <option value="">Best Time (Auto)</option>
            <option value="">Schedule for Later</option>
            <option value="">Upload Now</option>
          </select>
          </label>
          <button className='btn'>
            <div>📤</div>
            <p>UPLOAD TO YOUTUBE</p>
          </button>
        </div>

      </div>


    </div>
  )
}

export default CreateVideoMain;
