import React from 'react'
import {ArrowRight} from 'lucide-react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
        <h2 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
        <div>
          <p className='text-shadow-2xs text-xl font-semibold leading-relaxed text-white mb-14'>{props.intro}</p>
          <div
            className="group relative w-full h-14 text-white text-base font-medium cursor-pointer"
            style={{ "--c":props.color }}
          >
            {/* Pill */}
            <div className="absolute left-0 top-0 h-14 w-[190px] rounded-full bg-[var(--c)]" />

            {/* Circle */}
            <div className="absolute right-0 top-0 h-14 w-14 rounded-full bg-[var(--c)]" />

            {/* Bridge */}
            <div
              className="absolute top-0 left-[182px] h-14 w-[26px]"
              style={{
                background: `
                  radial-gradient(circle 18px at 50% -1px, transparent 17px, var(--c) 18px) top / 100% 50% no-repeat,
                  radial-gradient(circle 18px at 50% calc(100% + 1px), transparent 17px, var(--c) 18px) bottom / 100% 50% no-repeat
                `,
              }}
            />

            {/* Text */}
            <span className="text-xl absolute left-5 top-1/2 -translate-y-1/2">{props.tag}</span>

            {/* Arrow */}
            <ArrowRight
              size={35}
              strokeWidth={1.25}
              className="absolute right-4 top-1/2 -translate-y-1/2 transition-transform group-hover:translate-x-1"
            />
          </div> 
        </div>
    </div>
  )
}

export default RightCardContent
