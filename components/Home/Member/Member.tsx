import SectionHeading from '@/components/Helper/SectionHeading'
import { memberData } from '@/data/data'
import React from 'react'
import MemberCard from './MemberCard'

const Member = () => {
  return (
    <div className='pt-20 pb-20'>
      {/* Section Heading */}
      <SectionHeading heading='Our Members' />
      <div className='w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5  gap-8 items-center mt-16'>
        {/* Member Card */}
        {memberData.map((data) => {
          return (
            <div key={data.id}>
              <MemberCard member={data} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Member
