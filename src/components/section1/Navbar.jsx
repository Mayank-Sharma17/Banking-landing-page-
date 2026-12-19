import React from 'react'

const Navbar = (props) => {
  return (
    <div className='flex items-center justify-between py-8 px-18'>
        <h4 className='bg-[#15130E] text-xs font-bold tracking-[0.2em] text-white uppercase px-4 py-2.5 rounded-full ml-6'>{props.title}</h4>
        <button className='uppercase text-xs font-bold tracking-[0.2em] px-3 py-2 rounded-full'>↳ Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
