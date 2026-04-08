import './App.css'
import Nav from './components/Navbar/Nav.jsx'
import Side from './components/Sidebar/Side.jsx'
import Main from './components/Main/Main.jsx';
import CreateVideoMain from './components/Main_101/Create_Video_Main.jsx';
import VideoEditorMain from './components/Main_201/Video_Editor_Main.jsx';
import ThumbnailMakerMain from './components/Main301/Thumbnail_Maker_Main.jsx';
import AnalyticsMain from './components/Main701/Analytics_Main.jsx';
import ContentCalendarMain from './components/Main601/Content_Calendar_Main.jsx';
import ShortsGeneratorMain from './components/Main501/Shorts_Generator_Main.jsx';
import MusicLibraryMain from './components/Main401/Music_Library_Main.jsx';
import { useState } from 'react';

function App() {
  const [page, setPage] = useState();
  return (
    <>
      <Nav />
      <Side setPage={setPage} />

      {page === "main" && <Main />}
      {page === "create" && <CreateVideoMain />}
      {page === "editor" && <VideoEditorMain />}
      {page === "thumbnail" && <ThumbnailMakerMain />}
      {page === "music" && <MusicLibraryMain />}
      {page === "shorts" && <ShortsGeneratorMain />}
      {page === "calendar" && <ContentCalendarMain />}
      {page === "analytics" && <AnalyticsMain />}
      
    </>
  )
}

export default App;
