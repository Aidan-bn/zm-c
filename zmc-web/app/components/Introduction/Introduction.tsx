import { Button } from '@/components/ui/button'

export default function Introduction() {
  return (
    <div className="flex flex-col items-center gap-8 m-auto text-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <h2 className="text-2xl uppercase text-white font-bold">Farmers Power</h2>
        <p className="text-lg text-white font-medium">A complete one stop convenience for your agricultural products and services</p>
        <Button variant="destructive" className="bg-red-600 text-white font-bold uppercase md:w-fit">Get Started</Button>
    </div>
  )
}
