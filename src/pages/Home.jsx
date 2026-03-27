import React, { useState } from 'react'
import Add from '../components/Add'
import { Link } from 'react-router-dom'
import View from '../components/View'
import Categories from '../components/Categories'


const Home = () => {
  const [deleteResponseFromCategory,setDeleteResponseFromCategory]= useState("")
  const [addResponseFromHome,setAddResponseFromHome] = useState("")
  return (
    <div style={{paddingTop:'100px'}}>
      <div className='container mb-5 d-flex justify-content-between'>
        <Add setAddResponseFromHome={setAddResponseFromHome}/>
        <Link to={'/History'}>Watch History</Link>
      </div>
      <div className='container-fluid row my-5'>
        <div className='col-lg-6'>
          <h3>All Videos</h3>
          <View deleteResponseFromCategory={deleteResponseFromCategory} addResponseFromHome={addResponseFromHome}/>

        </div>
        <div className='col-lg-6'>
          <Categories setDeleteResponseFromCategory={setDeleteResponseFromCategory}/>

        </div>
      </div>

   
      </div>
  )
}

export default Home