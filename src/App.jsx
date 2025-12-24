import React, { useEffect, useState } from 'react'
import axios from 'axios'

import Gallery from './components/Gallery'
import Pagination from './components/Pagination'
import Loader from './components/Loader'

const App = () => {
  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=14`
    )
    setUserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [index])

  return (
    <div className="min-h-screen w-full bg-black text-white relative flex flex-col">
      
      <div className="flex-1 flex flex-wrap justify-center gap-6 p-6 relative">
        {userData.length === 0 ? (
          <Loader />
        ) : (
          <Gallery userData={userData} />
        )}
      </div>

      <Pagination
        index={index}
        setIndex={setIndex}
        setUserData={setUserData}
      />
    </div>
  )
}

export default App
