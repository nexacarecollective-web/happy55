import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-gray-100 p-4 flex justify-between items-center">
      <div className="text-xl font-bold">Nexacare</div>
      <div className="space-x-4">
        <Link href="/"><a>Home</a></Link>
        <Link href="/about"><a>About</a></Link>
        <Link href="/services"><a>Services</a></Link>
        <Link href="/contact"><a>Contact</a></Link>
      </div>
    </nav>
  )
}