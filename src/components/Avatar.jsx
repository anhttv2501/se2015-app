import React from 'react'

function Avatar(props) {
    const {name,gender,image}=props
  return (
    <div>
        <h3>Hello {gender?'Mr':'Miss'} {name}!</h3>
        <img style={{borderRadius:'50%',backgroundColor:'chocolate'}} src={image} width={200} height={200} />
        <hr/>
    </div>
  )
}

export default Avatar