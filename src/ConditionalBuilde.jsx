import React from 'react'
import Group from './Group'

const ConditionalBuilde = ({tree, setTree}) => {
  return (
    <div >
      <Group
      node={tree}
      updateNode={setTree}
      isRoot={true}
      />
    </div>
  )
}

export default ConditionalBuilde
