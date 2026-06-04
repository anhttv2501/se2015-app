import React from 'react'
import img from '../aset/sinner.png'
import img1 from '../logo.svg'
//export name
export const Profile=()=>{
    return (
        <>
        <h3>This a image stored at public</h3>
        <img src='/images/taylor.png' width={100} height={130} />
        </>
    );
}

export const Profile2=()=>{
    return (
        <>
        <h3>This a image stored at src</h3>
        <img src={img} width={190} height={100} />
        <img src={img1} width='200px' height='200px' />
        </>
    );
}

function Gallery() {
  return (
    <div>
        <h3>This is the Gallery component </h3>
        <Profile/>
        <hr/>
        <Profile2/>
    </div>
  )
}

export default Gallery