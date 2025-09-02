import React from 'react'
import { assets } from '../../assets/assets'
import Image from 'next/image'
import { useAppContext } from '@/context/AppContext'
import { useClerk } from '@clerk/nextjs'
import { NextResponse } from 'next/server'

const Navbar = () => {

  const { router } = useAppContext()
  const { signOut } = useClerk()

  const handleLogout = async () => {
    try {
      await signOut() // Sign out the user
      router.push('/') // Redirect to the homepage (or login page)
    } catch (error) {
      return NextResponse(error.message)
    }
  }

  return (
    <div className='flex items-center px-4 md:px-8 py-3 justify-between border-b'>
      <Image onClick={()=>router.push('/')} className='w-28 lg:w-32 cursor-pointer' src={assets.logo} alt="" />
      <button onClick={handleLogout}className='bg-green-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logout</button>
    </div>
  )
}

export default Navbar