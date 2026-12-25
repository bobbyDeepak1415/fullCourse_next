import Link from 'next/link'
import { buttonVariants } from '../ui/button'

const Navbar = () => {
  return (
    <nav className='py-5 flex w-full items-center justify-between'>
      <div className='flex items-center gap-8'>
        <Link href='/'>
        <h1 className='text-3xl font-bold'>
            Next<span className='text-blue-600'>Pro</span>
        </h1>
        </Link>

        <div className='gap-2 flex items-center'>
            <Link href='/'>Home</Link>
            <Link href='/blog'>Blog</Link>
            <Link href='/create'>Create</Link>
        </div>
      </div>
      <div className='flex items-center gap-2'>
<Link className={buttonVariants()} href='/auth/sign-up'>Sign Up</Link>
<Link href='/auth/login'>Login</Link>
      </div>
    </nav>
  )
}

export default Navbar
