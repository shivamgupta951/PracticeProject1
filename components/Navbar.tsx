'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

function Navbar() {
  const pathname = usePathname()

  return (
    <div className="fixed top-0 z-50 w-full h-[10%] bg-linear-to-r from-purple-950 via-orange-950 to-gray-800 flex justify-between px-10 items-center border">
      
      <div className="flex items-center gap-2 bg-linear-to-r from-black to-green-950 px-2 p-1 rounded-xl">
        <Image
          src="/logo.png"  
          alt="Yemmy Travel Logo"
          width={50}
          height={50}
          priority 
          className='rounded-2xl'
        />
        <div className="flex text-pink-700 font-extrabold">
          <div className='mx-1 text-yellow-400'>Yemmy</div> Travel Agency
        </div>
      </div>

      {/* Links */}
      <div className="flex items-center gap-5 text-white">
        <Link href="/">
          <span className={pathname === "/" ? "text-yellow-300" : ""}>Home</span>
        </Link>

        <Link href="/destination">
          <span className={pathname === "/destination" ? "text-yellow-300" : ""}>
            Destination
          </span>
        </Link>

        <Link href="/contact">
          <span className={pathname === "/contact" ? "text-yellow-300" : ""}>
            ContactUs
          </span>
        </Link>
      </div>
    </div>
  )
}

export default Navbar
