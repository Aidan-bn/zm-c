import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

                // <Link href="/">Home</Link>
                // <Link href="/pages/about">About Us</Link>
                // <Link href="/pages/contact">Contact Us</Link>
                // <Link href="/pages/portfolio">Portfolio</Link>
                // <Link href="/pages/shoppers">Shoppers</Link>
                // <Link href="/pages/products">Products and Service</Link>
export const navLinks = [
  {
    path: '/',
    tag: 'home'
  },
  {
    path: '/pages/about',
    tag: 'About Us'
  },
  {
    path: '/pages/contact',
    tag: 'Contact Us'
  },
  {
    path: '/pages/portfolio',
    tag: 'Portfolio'
  },
  {
    path: '/pages/shoppers',
    tag: 'Shoppers'
  },
  {
    path: '/pages/products',
    tag: 'Products and Service'
  }
]

export const images = [
  '/landing/agri-bg-01.jpg',
  '/landing/agri-bg-03.jpg',
  '/landing/agri-bg-04.jpg',
  '/landing/agri-bg-05.jpg'
];