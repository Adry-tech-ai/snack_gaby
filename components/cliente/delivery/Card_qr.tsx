import React from 'react'
import Image from 'next/image'
import '@/components/cliente/delivery/Card_qr.css'

function Card_qr() {
  return (
    <div className='card'>
        <h1>SNACK GABY</h1>
        <span>--BOLIVIA--</span>
        <Image src="/qr_image.png" alt="QR Code" width={200} height={200} />
        <div className='container'>
            <h2 className='subtitle'>Guardar imagen QR</h2>
        </div>
    </div>
  )
}

export default Card_qr