import React, { useEffect, useState } from 'react'
import Videocard from './Videocard'
import { Col, Row } from 'react-bootstrap'
import { getAllVideosAPI } from '../services/allAPI'





const View = ({addResponseFromHome,deleteResponseFromCategory}) => {
  const [deleteVideoResponseFromVideocard,setDeleteVideoResponseFromVideocard]= useState
  ("")
  const [allVideos,setAllVideos]= useState([])
  useEffect(()=>{
    getAllVideos()
  },[addResponseFromHome,deleteVideoResponseFromVideocard,deleteResponseFromCategory])
  console.log(allVideos);
  


  const  getAllVideos = async ()=>{
    try {
      const result = await getAllVideosAPI()
      console.log(result);

      if(result.status>=200 && result.status<300){
        setAllVideos(result.data)
      }
      
      
    } catch (err) {
      console.log(err);
      
      
    }
  }

  const dragOverView=(e)=>{
    e.preventDefault()
  }
  return (
   <>
   <Row droppable="true" onDragOver={dragOverView} onDrop={e=>categoryVideoDropOverView(e)}> 
    {
    allVideos?.length>0?
  allVideos?.map(video=>(
    <Col className='mb-2' sm={12} md={6} lg={4}>
    <Videocard setDeleteVideoResponseFromVideocard={setDeleteVideoResponseFromVideocard} displayData={video}/>
    </Col>
  ))

  :

  <div className='fw-bolder text-danger fs-5' > No videos uploaded yet ..!</div>


}
   </Row>
  
   </>
  )
}

export default View