import React from 'react'

const Pagination = ({ index, setIndex, setUserData }) => {
  return (
    <div className="flex justify-center items-center gap-6 p-4 border-t border-gray-800">
      <button
        className="cursor-pointer active:scale-95 bg-amber-500 text-black 
        text-sm rounded px-4 py-2 font-semibold disabled:opacity-50"
        disabled={index === 1}
        onClick={() => {
          if (index > 1) {
            setIndex(index - 1)
            setUserData([])
          }
        }}
      >
        Prev
      </button>

      <h4 className="text-sm font-medium text-gray-300">
        Page {index}
      </h4>

      <button
        className="cursor-pointer active:scale-95 bg-amber-500 text-black 
        text-sm rounded px-4 py-2 font-semibold"
        onClick={() => {
          setUserData([])
          setIndex(index + 1)
        }}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
