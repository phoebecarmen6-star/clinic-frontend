import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LibraryFooter from './components/LibraryFooter';
import LibraryHeader from './components/libraryheader';
import Office from './components/Office'
import AvailableOffices from './components/AvailableOffices';
import LibraryMain from './components/LibraryMain';
import { Routes, Route  } from 'react-router-dom';
import LibraryLogin from './components/LibraryLogin';


function App() {
  


  return (
    <>
    {/* <LibraryHeader /> */}
    {/* <Office/> */}
    {/* <AvailableOffices/> */}
    <Routes>
      <Route path="/" element={<LibraryLogin/>}/>
      <Route path="/offices" element ={<AvailableOffices/>}/>
      <Route path="/main" element ={<LibraryMain/>}/>
    </Routes>
    {/* <LibraryFooter/> */}
    {/* <LibraryMain/> */}
  


     </>
  )
}

export default App
