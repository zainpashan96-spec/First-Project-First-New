import assets from '../../assets/assets'
import './Main.css'

const Main = () => {
  return (
    <div className='main'>


    <div className='main_title'>
      <h1>Trend Research</h1>
      <p>Find viral topics with AI-powered analysis</p>
    </div>

      <div className='research_container'>
        <label htmlFor="drop_down_list">Research Method</label>
        <select name="" id="drop_down_list">
          <option value="">Currently Trending</option>
          <option value="">High Search Volume Keywords</option>
          <option value="">People Also Ask</option>
          <option value="">Competition Gap Analysis</option>
        </select>

        <label htmlFor="input_text">Topic / Keyword</label>
        <input type="text" name="" id="input_text" />

        <button className='research_btn'>START RESEARCH</button>

      </div>

      <div className='trend_research_container'>

        <div className='research_container_title'>
          <div>🔥</div>
          <h3>Trending Now</h3>
        </div>

        <div className='research_container_card'>
          <div>
            <h2>Pentagon USO Files Released</h2>
            <p>3.2M searches . Low competition . Breaking news</p>
          </div>
          <button className='research_container_btn'>USE THIS</button>
        </div>

        <div className='research_container_card'>
          <div>
            <h2>Dark Psychology Manipulation Tricks</h2>
            <p>2.1M searches . Trending up 340% . Perfect for your niche</p>
          </div>
          <button className='research_container_btn'>USE THIS</button>
        </div>

        <div className='research_container_card'>
          <div>
            <h2>Bermuda Triangle Mystery 2024 Update</h2>
            <p>1.8M searches . Medium competition . Evergreen content</p>
          </div>
          <button className='research_container_btn'>USE THIS</button>
        </div>

      </div>

    </div>
  )
}

export default Main
