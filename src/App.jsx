import {useState } from 'react'
import ConditionalBuilde from './ConditionalBuilde'

function App() {
  const [tree, setTree] = useState({
    id : "root",
    type : "group",
    operator : "AND",
    children : []
  })

  return (
    <>
      <div style={{ textAlign : "center"}}> React Visual Condition Builder</div>
      <ConditionalBuilde tree={tree} setTree={setTree} />
      <h4><pre>{JSON.stringify(tree, null, 2)}</pre></h4>
    </>
  )
}

export default App
