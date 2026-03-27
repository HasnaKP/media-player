import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { deleteHistoryAPI , deleteVideoAPI, getAllHistoryAPI } from '../services/allAPI'




const History = () => {
  const [allVideoHistory,setAllVideoHistory] =  useState([])

useEffect(()=>{
  getAllHistory()
},[])
console.log(allVideoHistory);



 const getAllHistory = async ()=>{
  try {
    const result = await getAllHistoryAPI()
    if(result.status>=200 && result.status<300){
      setAllVideoHistory(result.data)
    }else{
      console.log(result);
      
    }


    
  } catch (err) {
    console.log(err);
    
    
  }
}

  const removeHistory = async(id)=>{
    try {
      await deleteHistoryAPI(id)
      getAllHistory()
    } catch (err) {
      console.log(err);
      
      
    
  }
 }

  return (
 <div style={{paddingTop:'100px'}}>
  <div className='container d-flex justify-content-between'>
    <h1>Watch History</h1>
    <Link to={'/Home'}>back to home</Link>
  </div>
  <table className='container table my-5'>
    <thead>
      <tr>
        <th>#</th>
        <th>Caption</th>
        <th>Link</th>
        <th>TimeStamp</th>
        <th>...</th>
      </tr>
    </thead>
    <tbody>
      {
        allVideoHistory?.length>0?
        allVideoHistory?.map((videoDetails, index)=>(

      
      
      <tr key={videoDetails?.id}>
      <td>{index+1}</td>
      <td>{videoDetails?.caption}</td>
      <td><a href={videoDetails?.youtubeLink}>{videoDetails?.youtubeLink}</a></td>
      <td>{videoDetails?.timestamp}</td>
      <td><button onClick={()=>removeHistory(videoDetails?.id)} className='btn'><i class="fa-solid fa-trash text-danger"></i></button></td>
      </tr>
        ))
        :
        <div>You dont watch any one</div>
      }
    </tbody>
  </table>
 </div>
  )
}


export default History