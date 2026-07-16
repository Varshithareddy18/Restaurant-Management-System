import React from 'react'

export default function BgVideo({ src }) {
  return (
    <>
      <video autoPlay muted loop playsInline id="bg-video">
        <source src={src} type="video/mp4" />
      </video>
      <div className="overlay"></div>
    </>
  )
}
