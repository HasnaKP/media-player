import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div >
    <Navbar style={{zIndex:1}} className=" bg-info">
    <Container >
      <Navbar.Brand href="#home">
        <Link to ={'/'} style={{textDecoration:'none', paddingRight:'10px'}}><i class="fa-solid fa-music"></i></Link>
   
        <span style={{color:'white'}}>Media Player</span>
      </Navbar.Brand>
    </Container>
  </Navbar>
  </div>
  )
}

export default Header