import React, { useState } from 'react'
import LibraryButton from './LibraryButton'
import axios from 'axios';



function Office() {
const [officeName,setOfficeName] = useState("");
const [officeNmbr,setOfficeNmbr] = useState("");

async function saveOffice() {
    try{
        const response = await axios.post("http://localhost:8080/api/offices/save",{
            name:officeName,
            officeNumber:officeNmbr
        })
    

        if(response.status == 200){
            alert("save sucessfully");
        }
        else{
            alert("Office not saved");
        }
    }
    catch(error){
        alert("this error is " +error);
    }

}

async function deleteOffice() {
    try{
        const response = await axios.delete(`http://localhost:8080/api/offices/deleteByNumber/${officeNmbr}`)
        if(response.status == 200){
            alert("deleted sucessfully");
        }
        else{
            alert("Office delete failed");
        }
    }
    catch(error){
        alert("this error is " +error);
    }
    
}
  return (
    <div>
        <h1>Save Office</h1>
        <label>OFFICE NAME : </label>
        <input type="text" onChange={e=>setOfficeName(e.target.value)} /> <br />
        <label>OFFICE NUMBER :</label>
        <input type="text" onChange={e=>setOfficeNmbr(e.target.value)}/> <br />
        <LibraryButton  buttonAction={saveOffice} buttonLabel="Save"/>

        <h2>Delete Office</h2>
        <input type=""  placeholder='Office Number' onChange={e=>setOfficeNmbr(e.target.value)}/>
        <LibraryButton  buttonAction={deleteOffice} buttonLabel="Delete"/>
        
    </div>
  )
}

export default Office