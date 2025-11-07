import React from 'react'
import Video from './video'

const HomeHeroText = () => {
  return (
    <div className='font-[font1] pt-5 text-center'>
        <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>The spark for</div>
        <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center gap-4'> all 
          <div className=' relative h-[8vw] w-[8vw]  rounded-full overflow-hidden flex-shrink-0'>
            <Video/>
            </div>things</div>
        <div className='text-[9.5vw] uppercase leading-[8vw] flex items-center justify-center'>creative</div>
    </div>
  )
}

export default HomeHeroText