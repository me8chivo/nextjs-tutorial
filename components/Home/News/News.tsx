
import Video from 'next-video'
import den from '@/videos/den.mp4'
import sabor from '@/videos/sabor.mp4'
import kktv from '@/videos/kktv.mp4'
import SectionHeading from '@/components/Helper/SectionHeading'
import React from 'react'

const News = () => {
  return (
    <div className="pt-16 pb-16">
      {/* Section Heading */}
      <SectionHeading heading="Legacy Band Videos" />
      <div className="w-[80%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 items-center mt-20">
        <div>
          <Video src={kktv} />
        </div>
        <div>
          <Video src={sabor} />
        </div>
        <div>
          <Video src={den} />
        </div>
      </div>
    </div>
  )
}

export default News
