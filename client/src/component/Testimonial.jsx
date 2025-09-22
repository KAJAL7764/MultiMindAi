import React from 'react'
import { assets, dummyTestimonialData } from '../assets/assets.js';

export default function Testimonial() {
  return (
    <div className='bg-gradient-to-b from-black via-[#0e1231] to-[#30135f]'>
      <div className='px-4 sm:px-20 lg:px-32 py-20'>
        <div className="flex flex-wrap items-center justify-center gap-6 pt-14">

          {dummyTestimonialData.map((item, index) => (
            <div key={index} className="text-sm w-80 border mt-14 border-gray-200 pb-6 rounded-lg">
              <div className="flex flex-col items-center px-5 py-4 relative">
                <img className="h-24 w-24 absolute -top-14 rounded-full" src={item.image} alt={`userImage-${index}`} />
                <div className="pt-8 text-center">
                  <h1 className="text-lg font-medium text-white">{item.name}</h1>
                  <p className="text-white/80">{item.title}</p>
                </div>
              </div>
              <p className="text-white/80 px-6 text-center">{item.content}</p>
              <div className="flex justify-center pt-4">
                <div className="flex gap-0.5">
                  {Array(5)
                    .fill()
                    .map((_, starIndex) => (
                      <img
                        key={starIndex}
                        src={starIndex < item.rating ? assets.star_icon : assets.star_dull_icon}
                        className="w-4 h-4"
                        alt="star"
                      />
                    ))}
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  )
}
