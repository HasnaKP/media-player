import React, { useState } from 'react'
import { Button, FloatingLabel, Form, Modal } from 'react-bootstrap'
import { saveVideoAPI } from '../services/allAPI'



const Add = ({setAddResponseFromHome}) => {
const [invalidYoutubeLink, setInvalidYoutubeLink] = useState(false)
   
  const [VideoDetails,setVideoDetails] = useState({
    caption:"",imageUrl:"",youtubeLink:""
  })
  console.log(VideoDetails);
  
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

   const extractingEmbedLinkFromYoutubeLink = (userInputYoutubeLink)=>{
    // steps for creating embed link
    if(userInputYoutubeLink.includes("https://www.youtube.com/watch?v=")){
      console.log(userInputYoutubeLink.split("v=")[1].slice(0,11));
const videoId = userInputYoutubeLink.split("v=")[1].slice(0,11)
setInvalidYoutubeLink(false)
setVideoDetails({...VideoDetails,youtubeLink:`https://www.youtube.com/embed/${videoId}`})

      
    }else{
 setInvalidYoutubeLink(true)
 setVideoDetails({...VideoDetails,youtubeLink:""})
    }
   }

   const handleUploadVideo= async ()=>{
    // destructuring
const {caption,imageUrl,youtubeLink} = VideoDetails
if(caption && imageUrl && youtubeLink){
try { 
  const result = await saveVideoAPI(VideoDetails)
  console.log(result);

  if(result.status>=200 && result.status<=300){
    alert("Video Uploaded Successfully")
    handleClose()
    // pass the result to view component
    setAddResponseFromHome(result)
  }else{
    console.log(result);
    
  }

  
  
} catch (err) {
  console.log(err);
  
  
}
}else{
  alert("please fill the form..!")

}
  }
  return (
    <>
    <div className='d-flex align-items-center'>
      <h5>Upload New Video</h5>
      <button onClick={handleShow} className='btn btn-warning ms-3 rounded-circle fw-bolder fs-5'>+

      </button>

    </div>
    {/* modal */}
    <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Upload Video </Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <div className='border rounded p-3'> 
        <FloatingLabel className='mt-2' controlId="floatingCaption" label="Video caption">
        <Form.Control onChange={e=>setVideoDetails({...VideoDetails,caption:e.target.value})} type="text" placeholder="Video Caption" />
      </FloatingLabel>
      <FloatingLabel className='mt-2' controlId="floatingUrl" label="Video Image URL">
        <Form.Control onChange={e=>setVideoDetails({...VideoDetails,imageUrl:e.target.value})} type="text" placeholder="Video Image URL" />
      </FloatingLabel>
      <FloatingLabel  className='mt-2'  controlId="floatingLink" label="Video Youtube Link">
        <Form.Control  onChange={e=>extractingEmbedLinkFromYoutubeLink(e.target.value)} type="text" placeholder="Video Youtube Link" />
      </FloatingLabel>

        </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            cancel
          </Button>
          <Button onClick={handleUploadVideo} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>

    </>
  )
}

export default Add