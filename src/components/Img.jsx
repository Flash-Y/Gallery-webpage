import React from 'react'

const Img = (props) => {
  return (
    <div>
      <a href={props.elem.url} target='_blank'>
            <div key={props.elem.id} className=' overflow-hidden h-40 w-44 rounded-xl' >
          <img className='h-full w-full object-cover ' src={props.elem.download_url}   loading='lazy' />

        </div>
        <h3 className='text-center py-2'>{props.elem.author}</h3>
          </a>
    </div>
  )
}

export default Img
