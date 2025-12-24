import React from 'react'
import ImageCard from './ImageCard'

const Gallery = ({ userData }) => {
  return (
    <>
      {userData.map((elem, idx) => (
        <ImageCard key={idx} elem={elem} />
      ))}
    </>
  )
}

export default Gallery
