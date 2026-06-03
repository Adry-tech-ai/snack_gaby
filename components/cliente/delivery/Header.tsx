import Image from "next/image"
import '@/components/cliente/delivery/Header.css'

function Header() {
  return (
    <div className='container'>
        <Image src="/Border.svg" alt="Logo" width={40} height={40} />
        <h2 className="site">Inicio</h2>
        <Image src="/Vector.svg" alt="Logo" width={32} height={34} />
    </div>
  )
}

export default Header