import React, { useState } from 'react'
import { Button, Card, Modal } from 'react-bootstrap'
import { deleteVideoAPI, saveHistoryAPI } from '../services/allAPI';



const Videocard = ({displayData,setdeleteVideoResponseFromVideocard,insideCategory}) => {
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = async () => {
      // modal show
      setShow(true);
      // store history in json
    const {caption,youtubeLink} = displayData
    const sysDataTime = new Date()
    console.log(sysDataTime);
    const timestamp = sysDataTime.toLocaleString('en-us',{timeZoneName:"short"})
    const historyDetails = {caption,youtubeLink,timestamp}
    try {
    await saveHistoryAPI(historyDetails)  
    } catch (err) {
      console.log(err);
      
      
    }
  }


    const removeVideo = async (id)=>{
      try {
        const result = await deleteVideoAPI(id)
        setdeleteVideoResponseFromVideocard(result)

        
      } catch (err) {
        console.log(err);
        
        
      }
    }
    
    const videoCardDragStarted =(e,dragVideoDetails)=>{
      console.log("inside drag",dragVideoDetails?.id);

      // share data using event drag start
      e.dataTransfer.setData("videoDetails",JSON.stringify(dragVideoDetails))
      
    }
    
  

  return (
    <>
       <Card draggable={true} onDragStart={e=>videoCardDragStarted(e,displayData)} style={{ width: '18rem' }}>
      <Card.Img onClick={handleShow} variant="top" height={'150px'} src={displayData?.imageUrl} />
      <Card.Body>
     
        <Card.Text className='d-flex justify-content-between'>
        <p>{displayData?.caption}</p>
        {
          !insideCategory &&
          <button onClick={()=>removeVideo(displayData?.id)} className='btn'> <i class="fa-solid fa-trash text-danger"></i></button>

        }
        </Card.Text>
       
      </Card.Body>
    </Card>


      <Modal size='lg' show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Caption</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <iframe width="100%" height="480" src={`${displayData?.youtubeLink}?autoplay=1`}  title="PSY-TRANCE ◉ Creeds - Push Up (Luminatix Remix)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </Modal.Body>
      </Modal>

    
    </>
  )
}

export default Videocard