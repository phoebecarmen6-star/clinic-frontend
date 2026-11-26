import React, { useState } from 'react'
import LibraryButton from './LibraryButton';
import LibraryHeader from './libraryheader';
  

function LibraryMain() {

    const [count,setCount] = useState(0);

    function incrementNumber(){
        setCount(count + 1);
        console.log("This is the increment value "+count);
    }
  return (
    <div>
        <main>
            <LibraryHeader/>
        
            <h2>Welcoming page</h2>
            <LibraryButton buttonLabel="Increment" buttonAction={incrementNumber}/>
            <div>Increment value is {count}</div>
        </main>
    </div>
  )
}

export default LibraryMain