import React from 'react'

const Contact = () => {
  return (
   <div className="container">
    <div className='row'> 
      <div className="col-md-6"> 
        <div className="mb-3">
          <h3><u><b>Please Give Us Your Information</b></u></h3>
  <label for="exampleFormControlInput1" className="form-label">FullName</label>
  <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="ENTER YOUR NAME" />
</div>
<div className="mb-3">
  <label for="exampleFormControlInput1" className="form-label">Address</label>
  <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="ENTER  YOUR ADDRRESS" />
</div>
<div className="mb-3">
  <label for="exampleFormControlInput1" className="form-label">MobailNumber</label>
  <input type="number" className="form-control" id="exampleFormControlInput1" placeholder="ENTER YOUR MOBAIL NUMBER" />
</div>

<div className="mb-3">
  <label for="exampleFormControlInput1" className="form-label">EmailAddress</label>
  <input type="email" className="form-control" id="exampleFormControlInput1" placeholder="name@example.com" />
</div>
<div class="d-grid gap-2 col-6 mx-auto">
  <button class="btn btn-primary" type="button">SUBMIT</button>
  
</div>
</div>

      <div className="col-md-6"> 
        <img src="https://images.unsplash.com/photo-1689659700109-db8a16a7da0a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D" alt="ContactImage" />
      </div>
    </div>
    </div>
  )
}

export default Contact
