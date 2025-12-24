import React from 'react'

const ImageCard = ({ elem }) => {
  return (
    <div className="w-44 space-y-2 hover:scale-105 transition-transform duration-200">
      <a
        href={elem.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="h-40 w-44 overflow-hidden rounded-xl shadow-lg">
          <img
            className="h-full w-full object-cover"
            src={elem.download_url}
            alt={elem.author}
          />
        </div>
        <h2 className="font-semibold text-sm text-center text-gray-200">
          {elem.author}
        </h2>
      </a>
    </div>
  )
}

export default ImageCard
