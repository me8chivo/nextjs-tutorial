import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'
import TourSlider from './TourSlider'

const Tours = () => {
  return (
      
    <div className="pt-20 pb-20">

      {/* Section Heading */}
        <SectionHeading heading="Exploring Our Tours" />
      
      {/* Section Content */}
        <div className="mt-14 w-[80%] mx-auto">
        
      {/* Tours Slider */}
        <TourSlider />
        </div>
      </div> 

  )
}

export default Tours
