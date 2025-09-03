import clickCounter from "./clickCounter"
import HoverCounter from "./HoverCounter"
import withCounter from "./withCounter"


const EnhancedClickCounter = withCounter(clickCounter, 1)
const EnhancedHoverCounter=withCounter(HoverCounter,5)


function App() {
    return (
    <div style={{textAlign:"center"}}>
      <h1>High-order Components Demo</h1>
      <EnhancedClickCounter />
      <EnhancedHoverCounter />
   
    </div>
  )
}

export default App
