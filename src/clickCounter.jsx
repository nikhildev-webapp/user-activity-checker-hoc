import React from 'react'

const clickCounter = ({count,incrementCount}) => {
  return (
      <div style={{margin:'20px'}}>
          <button onClick={incrementCount}>Clicked {count} times</button>
      </div>
  )
}

export default clickCounter