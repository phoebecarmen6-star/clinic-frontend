import React from 'react'
import { Link } from 'react-router-dom'

function LibraryHeader() {

    const LibraryHeader = "LIBRARY MANAGEMENT SYSTEM";
  return (
    <div> 
      <nav>
        <Link to="/main" style={{ paddingRight: "10px" }}>DASHBOARD</Link>
        <Link to="/" style={{ paddingRight: "10px" }}>LOGIN</Link>
        <Link to="/offices" style={{ paddingRight: "10px" }}>OFFICES</Link>
      </nav>
    {/* <div> <h1>{LibraryHeader}</h1></div>
    <div><p>This is the library
        management for students books</p></div> */}
     </div> 
      
  )
}

export default LibraryHeader