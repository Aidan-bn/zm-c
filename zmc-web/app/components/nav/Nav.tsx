'use client'

import { useState } from 'react'
import Image from 'next/image'
import Logo from '../../../public/logo.png'
import Link from 'next/link'
import { Menu, ShoppingCart } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

export default function Nav() {
    const [open, setOpen] = useState(false);
    const closeMenu = () => setOpen(false);

  return (
    <header className='border-b'>
        <div className='conatiner mx-auto flex items-center justify-between py-4'>
            <Link href='/'><Image src={Logo} alt="Logo" className='w-8'/></Link>
            {/* Desktop menu */}
            <nav className='hidden md:flex items-center gap-6 md:w-60dvw'>
                <Link href="/">Home</Link>
                <Link href="/pages/about">About Us</Link>
                <Link href="/pages/contact">Contact Us</Link>
                <Link href="/pages/portfolio">Portfolio</Link>
                <Link href="/pages/shoppers">Shoppers</Link>
                <Link href="/pages/products">Products and Service</Link>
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
                            <Link href="/" onClick={closeMenu}>Home</Link>
                            <Link href="/pages/about" onClick={closeMenu}>About Us</Link>
                            <Link href="/pages/contact" onClick={closeMenu}> Contact Us</Link>
                            <Link href="/pages/portfolio" onClick={closeMenu}>Portfolio </Link>
                            <Link href="/pages/shoppers" onClick={closeMenu}> Shoppers</Link>
                            <Link href="/pages/products" onClick={closeMenu}>Products and Service</Link>
                            <Link href="/pages/cart" className='flex m-auto items-center gap-2' onClick={closeMenu}>
                                <ShoppingCart className='h-5 w-5 mt-8' />
                            </Link>
                        </nav>
                    </SheetContent>
                </Sheet>
            </div>
        </div>
    </header>
  )
}
