// This the High Order Components
import React, { useState } from 'react'

const withCounter = (WrappedComponent,incrementValue=1) => {
    return function withCounter(props) {
        const [count, setCount] = useState(0);

        const incrementCount = () => {
            setCount(prevCount=>prevCount+incrementValue)
        }
          return (
              <WrappedComponent
                  count={count}
                  incrementCount={incrementCount}
                  {...props}
              />
    )
    }
  
}

export default withCounter