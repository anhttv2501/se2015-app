import React from 'react'

function Box(props) {
    const {width='100px',height='100px',color='yellow',title='FPT'}=props;
  return (
    <div style={{
        width:width,
        height:height,
        backgroundColor:color
    }}>
     <h3>{title}</h3>
    </div>
  )
}

export default Box