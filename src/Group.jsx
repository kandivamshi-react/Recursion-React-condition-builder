import React from 'react'
import Rules from './Rules'
const createRule = () => ({
    id : Date.now().toString(),
    type : "rule",
    field : "Price",
    operator : ">",
    value : ""
})

const createGroup = () => ({   
    id : Date.now().toString(),
    type : "group",
    operator : "AND",
    children : []
 })
const Group = ({node, updateNode, isRoot}) => {

    const updateChild = (childId, newChild) => {
        const updatedChildren = node.children?.map(child => child.id === childId ? newChild : child)
        updateNode({
            ...node,
            children : updatedChildren
        })
    }

    const deleteChild = (childId) => {
        const updatedChildren = node.children?.filter(child => child.id !== childId)
        updateNode({
            ...node,
            children : updatedChildren
        })
    }

    const addRule = () => {
        updateNode({
            ...node,
            children : [...node?.children, createRule()]
        })
    }

    const addGroup = () => {
        updateNode({
            ...node,
            children : [...node?.children, createGroup()]
        })
    }

  return (
    <div  style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
      <select value={node?.operator} onChange={(e) => updateNode({
        ...node,
        operator : e.target.value
    })}>
        <option >AND</option>
        <option >OR</option>
      </select>

      {!isRoot && <button onClick={() => updateNode(null)}>Delete Group</button>}
      
      <div>
        {node?.children?.map((child) => child.type === "rule" 
        ? (<Rules key={child.id} rule={child} updateRule={(newRule) => updateChild(child.id, newRule)} deleteRule={() => deleteChild(child.id)} /> )
        : (<Group key={child.id} node={child} updateNode={(newGroup) => newGroup ? updateChild(child.id, newGroup) : deleteChild(child.id)}  />))}
      </div>
      <button onClick={addRule}> Rule</button>
      <button onClick={addGroup}> Group</button>
    </div>
  )
}

export default Group
