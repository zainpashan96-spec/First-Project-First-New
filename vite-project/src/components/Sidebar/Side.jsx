import './Side.css';



function Side({setPage}) {
  return (

    <div className='sidebar'>

      {/* first_section */}
      <div className='first_container'>
        <div className='main_img'>🔮</div>
        <h2>MysteryFiles-101</h2>
      </div>

     {/* second section*/}
      <div className='second_container'>
        <div className='nav_item'>
          <div className='side_icon'>📦</div>
          <p>PRODUCTION</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("main")}}>
          <div className='side_icon'>🔥</div>
          <p>Trend Research</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("create")}}>
          <div className='side_icon'>🎬</div>
          <p>Create Video</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("editor")}}>
           <div className='side_icon'>✂️</div>
          <p>Video Editor</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("thumbnail")}}>
          <div className='side_icon'>🖼️</div>
          <p>Thumbnail Maker</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("music")}}>
           <div className='side_icon'>🎵</div>
          <p>Music Library</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("shorts")}}>
           <div className='side_icon'>📱</div>
          <p>Shorts Generator</p>
        </div>
        <div className='nav_item'>
           <div className='side_icon'>📊</div>
          <p>MANAGEMENT</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("calendar")}}>
           <div className='side_icon'>📅</div>
          <p>Content Calendar</p>
        </div>
        <div className='nav_item' onClick={() => {setPage("analytics")}}>
           <div className='side_icon'>📈</div>
          <p>Analytics</p>
        </div>
      </div>

       {/* third section*/}
      <div className='third_container'>
        <div className='nav_item_thirdSection'>
          <div className='side_icon'>📋</div>
          <p>Reuse Last Settings</p>
        </div>
        <div className='nav_item_thirdSection'>
          <div className='side_icon'>🧠</div>
          <p>Load Previous Topic</p>
        </div>
        <div className='nav_item_primary'>
          <div className='side_icon'>⚙️</div>
          <p>SETTINGS</p>
        </div>
      </div>

    </div>
  )
}

export default Side;

     










