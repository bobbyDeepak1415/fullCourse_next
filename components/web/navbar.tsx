'use client'

import Link from 'next/link'
import { Button, buttonVariants } from '../ui/button'
import { ThemeToggle } from './theme-toggle'
import { useConvexAuth } from 'convex/react'
import { authClient } from '@/lib/auth-client'

const Navbar = () => {

  const {isAuthenticated,isLoading}=useConvexAuth()

  return (
    <nav className='py-5 flex w-full items-center justify-between'>
      <div className='flex items-center gap-8'>
        <Link href='/'>
        <h1 className='text-3xl font-bold'>
            Next<span className='text-blue-600'>Pro</span>
        </h1>
        </Link>

        <div className='gap-2 flex items-center'>
            <Link className={buttonVariants({variant:"ghost"})}  href='/'>Home</Link>
            <Link className={buttonVariants({variant:"ghost"})} href='/blog'>Blog</Link>
            <Link className={buttonVariants({variant:"ghost"})} href='/create'>Create</Link>
        </div>
      </div>
      <div className='flex items-center gap-2'>

{isLoading ? null :isAuthenticated ? (
  <Button onClick={()=>authClient.signOut({})}>Log out</Button>
):(
<>
<Link className={buttonVariants()} href='/auth/sign-up'>Sign Up</Link>
<Link className={buttonVariants({variant:"outline"})} href='/auth/login'>Login</Link>
</>
)}

<ThemeToggle/>
      </div>
    </nav>
  )
}

export default Navbar
