import React from 'react'
import "./Title.css"

export default function Title({para,title}) {
  return (
    <div className='title'>
        <p>{para}</p>
        <h2>{title}</h2>
    </div>
  )
}
