import React from 'react'

const About = () => {
  return (
    <div className='container'>
      <h4 style={{textAlign: "center", margin: "30px" , color: "black"}}> About Us </h4>
      <div className='row'>
        <div className='col-md-6'>
   <img
  className="img-fluid"
  src="https://images.unsplash.com/photo-1689659700109-db8a16a7da0a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"
  alt="image1"
  style={{ height: "400px", width: "400px", border:"double" , borderBlockColor:'black' }}/>

        </div>
        <div className='col-md-6'>
          
          <p style={{fontSize: "22px" , border: "double", padding : "10px", margin:"10px"}}>
          A smile is a universal, 
          instinctual facial expression created by
          flexing muscles around the mouth and eyes,
          signaling joy, friendliness, or amusement.
          It triggers brain chemical releases like dopamine, 
          improves mood, reduces stress, and strengthens social bonds.
          Genuine "Duchenne" smiles involve eye muscles,
          while others may be social. </p>
        </div>
      </div>
        <div className='row'>
            <div className='col-md-6'>

          <p style={{fontSize: "22px" , border: "double", padding : "10px", margin:"10px"}}>
            Key Aspects of Smiling:
<b>Biological Benefits:</b>
 Smiling can lower blood pressure,
  boost the immune system, 
  and is associated with a longer lifespan.
<b>Psychological Impact:</b>
 Even forced smiling can trick your brain 
 into feeling happier and reducing stress.
<b>Social Function:</b>
 It acts as a universal language of trust and connection,
  although cultural interpretations differ 
  (e.g., in Japan, eye expressions are key, while in the US, 
mouth expression is primary).</p>
       
        </div>
        <div className='col-md-6'>
      <img
  className="img-fluid"
  src="https://images.unsplash.com/photo-1689659700109-db8a16a7da0a?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D"
  alt="image2"
  style={{ height: "400px", width: "400px", border:"double" , borderBlockColor:'black' }}/>


  </div>
  
      </div>

    </div>
  )
}

export default About
