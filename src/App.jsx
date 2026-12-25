

import './App.css'

import Home from './pages/Home/Home'
import Iphone from './pages/iphone'
import Music from './pages/Music/Music'
import Watch from './pages/Watch/Watch'
//import AppleYoutube from './components/AppleYoutube/AppleYoutube'
import Mac from './pages/Mac/Mac'
import Four04 from './pages/Four04/NotFound'
import { Route, Routes } from 'react-router'
import SharedLayout from './components/SharedLayout/SharedLayout'
import Tv from './pages/Tv/Tv'
import AppleYoutube from './components/AppleYoutube/AppleYoutube'





function App() {


  return (
    <>
      
      <Routes>
        
        
        <Route path="/" element={<SharedLayout />}>
          <Route index="/" element={<Home />} />
          {/* {""} */}
          <Route path="mac" element={<Mac />} />
          <Route path="iphone" element={<Iphone />} />
          <Route path="music" element={<Music />} />
          <Route path="watch" element={<Watch />} />
          <Route path="Tv" element={<Tv/>}/>
          <Route path="*" element={<Four04 />} />
          

        </Route>
        
      </Routes>

      
       {/* <AppleYoutube/> */}
    </>
  );
}

export default App
