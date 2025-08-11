import React from 'react'
import { captalizeFirstLetter, transformRatedValue } from '@/utils'
import { Rating } from '@mui/material'

export default function Ratings({ category, idx }) {
  return (
    <>
      <li className='flex align-center' key={idx}>{
        category.category.split('_').map(captalizeFirstLetter).join(' ')}:
        <Rating className='mx-2' precision={0.5} readOnly value={transformRatedValue(category.rating)} />
      </li>
    </>
  )
}
