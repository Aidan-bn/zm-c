'use client'

import { useState } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.png'
import Link from 'next/link'
import { Menu, ShoppingCart } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/lib/utils'

export default function Nav() {
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

  return (
    <header className='border-b'>
        <div className='conatiner mx-auto flex items-center justify-between bg-red-100 p-4 mt-1'>
            <Link href='/' className='flex gap-2 justfy-center items-center'>
                <Image src={Logo} alt="Logo" className='w-8'/>
                Champion Agroworld
            </Link>
            {/* Desktop menu */}
            <nav className='hidden md:flex items-center gap-6 md:w-60dvw uppercase'>
                {
                    navLinks.map(link => <Link href={link.path} className='text-sm '>{link.tag}</Link>
                )}
                <Button variant='destructive' size="icon-lg">
                    <Link href="/pages/cart">
                        <ShoppingCart className='h-8 w-8' />
                    </Link>
                </Button>           
            </nav>
            {/* mobile menu */}
            <div className='md:hidden flex items-center gap-2'>
                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <Button variant='secondary' size='icon'>
                            <Menu className='h-5 w-5' />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side='right' className='w-[25px] '>
                        <nav className='flex flex-col items-start gap-4 mt-16 p-6'>
                            {   
                                navLinks.map(link => 
                                <Link href={link.path} onClick={closeMenu}>{link.tag}</Link> 
                                )}
                            <Link href="/pages/cart" className='m-auto' onClick={closeMenu}>
                                <Button variant="destructive" >
                                    <ShoppingCart className='h-5 w-5' />
                                </Button>
                            </Link>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </div>
    </header>
  )
}
