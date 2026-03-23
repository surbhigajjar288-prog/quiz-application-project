import React from 'react'


const Feedback = () => {
  return (
    <div>
      <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
    <div id="emailHelp" class="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div class="mb-3">
    <label for="exampleInputFeedback1" class="form-label">Feedback</label>
    <input type="textarea" class="form-control" id="exampleInputFeedback1"/>
  </div>
  <div class="mb-3 form-check">
    <input type="submit" class="form-check-input" id="exampleCheck1"/>
    <label class="form-check-label" for="exampleCheck1">Thank You For Feedback</label>
  </div>
  <button type="submit" class="btn btn-primary">Submit Your Feedback</button>
</form>
    </div>
  )
}

export default Feedback
