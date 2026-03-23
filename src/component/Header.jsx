import React from 'react'
import '../CSS/Header.css'


const Header = () => (
 <div className='container-fuild'>
    <div className='row'>
        <div className='col-md-6'>
    <img className="img-fluid" src="https://images.unsplash.com/photo-1689659700109-db8a16a7da0a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D" height={65} width={65} />
    </div>
          <div className='col-md-6'>    
    <form className="d-flex" role="search">
      <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"  />
      <button className="btn btn-outline-success" type="submit"> Search</button>
    </form>
        </div>
  </div>
  </div>


)

export default Header
