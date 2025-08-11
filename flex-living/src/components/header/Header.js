import React from 'react'
import ManagerImage from '../../../public/manager.png'

export default function Header() {
  return (
    <div className=' h-15 flex items-center justify-between px-4'>
      <p className='text-3xl'>Flex Manager</p>
      <img className='border-1 border-amber-50 rounded-4xl h-10' src={ManagerImage.src} alt="manager" />
    </div>
  )
}
