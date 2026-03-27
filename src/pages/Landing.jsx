import React from 'react'
import musicgif from '../assets/musicgif.gif'
import { Link } from 'react-router-dom'
import guitar1 from '../assets/guitar1.gif'
import move from '../assets/move.gif'
import { Button, Card } from 'react-bootstrap'



const Landing = () => {
  return (
    <div style={{paddingTop:'100px' }} className='container'>
      <div className='row align-items-center'>
        <div className='col-lg-5'>
          <h3>Welcome to <span className='text-warning'>Media player</span></h3>
          <p style={{textAlign:'justify'}}> Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sunt, natus! Illum, soluta deleniti neque porro, asperiores totam vel fugiat veniam optio a doloremque provident, nesciunt culpa reprehenderit unde! Eveniet, voluptas.
          </p>
          <Link to={'/home'}className='btn btn-info'>Get Started</Link>

        </div>
        <div className='col'></div>
        <div className='col-lg-6'>
          <img src={musicgif} className='img-fluid ms-5' alt="" />
        </div>


      </div>

      {/* feature part */}
      <div className='my-5'>
        <h3 className='text-center'>Features</h3>
        <div className='row mt-5'>
          {/* card1 */}
          <div className='col-lg-4'>
          <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={guitar1} />
        <Card.Body>
        <Card.Title>Managing videos</Card.Title>
        <Card.Text>
          Users can upload,remove and delete videos
        </Card.Text>
      </Card.Body>
    </Card>

            
          </div>
          {/* card2 */}
          <div className='col-lg-4'>
          <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={musicgif} />
        <Card.Body>
        <Card.Title>Managing videos</Card.Title>
        <Card.Text>
          Users can upload,remove and delete videos
        </Card.Text>
      </Card.Body>
    </Card>

            
          </div>
          {/* card3 */}
          <div className='col-lg-4'>
          <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src={move} />
        <Card.Body>
        <Card.Title>Managing videos</Card.Title>
        <Card.Text>
          Users can upload,remove and delete videos
        </Card.Text>
      </Card.Body>
    </Card>

            
          </div>

        </div>
      </div>

      {/* last section */}
      <div className='my-5 row align-items-center border rounded p-5'>
        <div className='col-lg-5'>
          <h3 className='text-warning'>Simple fast And Powerfull</h3>
          <p><span className='fw-bolder text-danger'>Lorem ipsum dolor sit,</span> amet consectetur adipisicing elit. Sint dicta consequuntur nisi similique asperiores eligendi, incidunt provident. Nihil sit ex, vero reiciendis iste qui facilis ipsam suscipit unde, ad voluptates.</p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae iste recusandae illum aperiam? Fuga sint ipsam deleniti eos labore ratione officiis repellendus nostrum eaque quaerat. Voluptas officia non mollitia quas!</p>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Corporis qui eaque, vero quos ullam dolor quo voluptate, ex explicabo eum enim accusamus quibusdam unde eligendi voluptatibus blanditiis doloremque! Libero, placeat?</p>
        </div>
        <div className='col'></div>
        <div className='col-lg-6'>
        <iframe width="100%" height="480" src="https://www.youtube.com/embed/MQIVguU3v3k" title="PSY-TRANCE ◉ Creeds - Push Up (Luminatix Remix)" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

      </div>
      
      </div>

   
  
      
      

  )
}

export default Landing