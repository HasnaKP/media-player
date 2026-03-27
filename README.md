# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh











import React, { useState } from 'react'
import { Button, FloatingLabel, Form, Modal } from 'react-bootstrap';
import { deleteCategoryAPI, deleteVideoAPI, getAllCategoryAPI, saveCategoryAPI, updateCategoryAPI } from '../services/allAPI';




const Categories = (setDeleteResponseFromCategory) => {

  const [categoryName,setCategoryName] = useState('')

  const [allCategories,setAllCategories] = useState([])
   
  

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

const handleSaveCategory = async ()=>{
  if(categoryName){
    const categoryDetails = {categoryName,allVideos:[]}

    try {
      const result =  await saveCategoryAPI(categoryDetails)
      if(result.status>=200 && result.status<300){
        alert("Category Added")
        getAllCategories()
        handleClose()
      } 
    } catch (err) {
      console.log(err);
      
      
    }
  }else{
    alert("please provide a category name....!")
  }
}
  const getAllCategories = async()=>{
    try {
      const result =await getAllCategoryAPI()
      if(result.status>=200 && result.status<300){
       setAllCategories(result.data)
      
    }
  }catch (err) {
      console.log(err);
      
      
    }
    
} 

console.log(allCategories);
const removeCategory = async (id) =>{
  try {
    await deleteCategoryAPI(id)
    getAllCategories()
  } catch (err) {
    console.log(err);
    
    
  }
}

const dragOverCategory =(e)=>{
  e.preventDefault()
  
}

const videoCardDropOverCategory = async (e,categoryDetails)=>{
  console.log(categoryDetails);
  const videoDetails = JSON.parse(e.dataTransfer.getData("videoDetails"))
  console.log(videoDetails);
  // update category by adding video to allVideos
  categoryDetails.allVideos.push(videoDetails)
  console.log(categoryDetails);
  // api call to make update the category
  await updateCategoryAPI(categoryDetails)
  getAllCategories()
   const result = await deleteVideoAPI(videoDetails?.id)
  setDeleteResponseFromCategory(result)
  
  
  
}


  return (
    <>
    <div className='d-flex justify-content-around align-items-center'>
        <h3>All Categories</h3>
        <button onClick={handleShow}  className='btn btn-info ms-3 rounded-circle fw-bolder fs-5'>+</button>
    </div>


             {/* Display All Cattegories */}
            
    <div className='container-fluid p-3 m-3'>
      {/* single category view */}
    {
      allCategories?.length>0?
      allCategories?.map(categoryDetails=>(

  
      <div droppable ="true" onDragOver={dragOverCategory} onDrop={e=>videoCardDropOverCategory(e,categoryDetails)} key={categoryDetails?.id} className='border rounded mb-3'>
      <div className='d-flex justify-content-between'>
        <h5 > {categoryDetails?.categoryName} </h5>
        <button onClick={()=>removeCategory(categoryDetails?.id)} className='btn'> <i class="fa-solid fa-trash text-danger"></i></button>

      </div>
      {/* Display Category video */}
      <div className='row mt-2'>
          {
            categoryDetails?.allVideos?.length>0 &&
            categoryDetails?.allVideos?.map(video=>(
              <div key={video?.id} className='col-lg-4'>
            {/* video card */}
            <videoCard insideCategory={true} displayData={video}/>
  
          </div>
            ))
          }

        </div>
        {/* video card */}
    

    </div>
        ))
    :
    <div className='fw-bolder text-danger fs-5'> No categories added yet..!</div>
    }
    </div>

                      {/* modal */}
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>All Category</Modal.Title>
        </Modal.Header>
        <Modal.Body>
      
        <FloatingLabel className='mt-2' controlId="floatingcategoryName" label="Category Name">
        <Form.Control onClick={e=>setCategoryName(e.target.value)} type="text" placeholder="Category Name" />
      </FloatingLabel>
      
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSaveCategory} variant="primary">Add</Button>
        </Modal.Footer>
      </Modal>
    </>

    
  )
}

export default Categories