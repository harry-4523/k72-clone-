import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex item-center justify-center gap-2'>
      <div>
<Link className='text-[6.5vw] leading-[6vw] border-5 hover:border-[#D3FD50] hover:text-[#D3FD50] border-white rounded-full px-10 pt-5 uppercase' to='/projects'>Projects</Link>
        </div>
      <Link className='text-[6.5vw] leading-[6vw] border-5 hover:border-[#D3FD50] hover:text-[#D3FD50] border-white rounded-full px-10 pt-5 uppercase' to='/agence'>Agence</Link>
    </div>
  )
}

export default HomeBottomText