import React, { useEffect, useState } from 'react'
import axios from 'axios';

const App = () => {
  
  const[userdata,setUserdata] = useState([])
  const[index,setIndex] = useState(1)
  const [loading, setLoading] = useState(true)

   const Data = async ()=>{
      const data = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)
      
      setUserdata(data.data)
      setLoading(false)
    }

    useEffect(()=>{
      Data()
    },[index])

 if (loading) {
    return (
      <div className="h-screen w-full bg-[#0b0d12] flex flex-col items-center justify-center gap-4">

        <div className="w-12 h-12 border-4 border-[#243247] border-t-blue-400 rounded-full animate-spin">
        </div>

        <h1 className="text-white text-xl font-semibold">
          Loading...
        </h1>

        <p className="text-gray-400 text-sm">
          Please wait while we prepare everything.
        </p>

      </div>
    )
  }

   
     let ing = userdata.map(function(elem,idx){
        return <div key={idx}>
          <a href={elem.url} target='_blank'>
            <div key={elem.id} className=' overflow-hidden h-40 w-44 rounded-xl' >
          <img className='h-full w-full object-cover ' src={elem.download_url}   loading='lazy' />

        </div>
        <h3 className='text-center py-2'>{elem.author}</h3>
          </a>
        </div>
      })


  return (


    <div className='bg-black overflow-auto h-screen p-4 text-white'>
    <div className='p-4 flex flex-wrap gap-4'>
      {ing}
       </div>

      <div className='flex justify-center items-center p-2 gap-3'>
        <button className='bg-transparent text-amber-500 border-2 cursor-pointer active:scale-98 border-white/30 text-sm rounded-full px-2.5 py-0.5'
        onClick={()=>{
          if(index>1) setIndex(index-1)
        }}>Prev</button>
        <button className='bg-transparent text-amber-500 border-2 cursor-pointer active:scale-98 border-white/30 text-sm rounded-full px-2.5 py-0.5'
        onClick={()=>{
          if(index<50)setIndex(index+1)
        }}>Next</button>
   

    </div>
    </div>
  )
}

export default App
