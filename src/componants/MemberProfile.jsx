import React from 'react'

const MemberProfile = ({name, role, image}) => {
  return (
    <div className='bg-white shadow-md rounded-lg p-4 border
     border-gray-200 hover:-translate-y-2 transition-all duration-200 
     ease-in-out hover:ring-2 ring-green-400 cursor-pointer'>
      <img src={image} alt="" className='w-32 h-32 mx-auto mb-4 object-cover rounded-full' />
      <h2 className='text-xl font-semibold text-gray-800 text-center'>{name}</h2>

      <p className='text-green-500 text-center'>{role}</p>
    </div>
    
  )
}

export default MemberProfile

