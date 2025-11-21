import React from 'react'
import { FaStar } from 'react-icons/fa'
import ReviewSlider from './ReviewSlider'

const Review = () => {
  return (
    <div className="pt-20 pb-20 flex flex-col items-center justify-center bg-[#13357b]">
      <div className="w-[80%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-2xl font-semibold text-white">
            What our customers and fans are saying
          </h1>
          <p className="mt-6 text-gray-200">
            Check out the swipable cards on the right to see what some of our devoted fans are
            saying about &quot;Legacy&quot;. Legacy has been around since 2005 performing in and around Colorado. Members have come and gone, but we are still performing.
          </p>
          {/* Ratings */}
          <div className="mt-6 flex items-center space-x-6">
            <div>
              <p className="text-2xl font-bold text-white">4.88</p>
              <p className="text-white mb-2"> Ratings</p>
              <div className="flex items-center">
                <FaStar className="text-white" />
                <FaStar className="text-white" />
                <FaStar className="text-white" />
                <FaStar className="text-white" />
                <FaStar className="text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <ReviewSlider />
        </div>
      </div>
    </div>
  )
}

export default Review
