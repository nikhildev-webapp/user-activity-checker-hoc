import React from 'react'

const HoverCounter = ({count,incrementCount}) => {
  return (
    <div style={{margin:'20px'}}>
          <h2 onMouseOver={incrementCount}>
              Hovred {count} times
          </h2>
    </div>
  )
}

export default HoverCounter