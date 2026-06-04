import React from 'react'

function Hello(props) {
    const {who,age}=props;
  return (
    <h2>
        Hello, {who}! {age && `Age ${age}`}
    </h2>
  )
}

export default Hello