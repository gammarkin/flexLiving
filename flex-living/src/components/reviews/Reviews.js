import { useState } from 'react'
import { Rating, Avatar } from '@mui/material'
import { Button } from 'antd'
import { stringAvatar } from '@/utils'

import Ratings from '../Ratings/Ratings'

export default function Review({ items, loading, isGoogleReviews }) {
  const [isPublic, setIsPublic] = useState(true)
  const [hiddenReviews, setHiddenReviews] = useState({})

  const handleToggleReview = (index) => {
    setHiddenReviews(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  return (
    <>
      {!loading ? (
        <div className='p-5'>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {items && items.result && items.result.map((item, index) => (
              <div className='mb-5 w-full border border-amber-25 rounded-2xl p-5' key={index}>
                <div className='flex justify-between  gap-2 mb-3'>
                  <p>{item.listingName}</p>
                  <p className='text-xs'>{item.submittedAt}</p>
                </div>

                <div className='flex flex-col items-center gap-2 mb-3'>
                  <Avatar {...stringAvatar(item.guestName)} />
                  <h2 className='py-3 font-bold border-amber-50'>{item.guestName}</h2>

                  {isGoogleReviews && (<Rating className='mx-2' precision={0.5} size='large' readOnly value={(item.rating)} />)}

                </div>

                <p className='mb-4 text-center text-2xl'>"{item.publicReview}"</p>

                {!isGoogleReviews && (
                  <div>
                    <strong>Ratings:</strong>
                    <ul>
                      {item.reviewCategory.map((category, idx) => (
                        <Ratings key={idx} category={category} idx={idx} />
                      ))}
                    </ul>
                  </div>
                )}

                <Button className='my-2 w-[100%]' onClick={() => handleToggleReview(index)}>
                  {hiddenReviews[index] ? 'Show to the publicReview' : 'Hide from the publicReview'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </>
  )
}
