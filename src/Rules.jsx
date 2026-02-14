import React from 'react'

const field = ["Price", "Category", "Rating"]
const operator = ["=", ">", "<", ">=", "<="]

const Rules = ({rule , updateRule,deleteRule}) => {
    const isInvalid = rule.value.trim() === "";
  return (
    <div>
      <select value={rule.field} 
      onChange={(e) => updateRule({...rule, field : e.target.value})}
      >
        {field?.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={rule.operator} onChange={(e) => updateRule({...rule, operator : e.target.value})}>
          {operator?.map(op => <option key={op} value={op}>{op}</option>)}
        </select>
        <input type="text" value={rule.value} onChange={(e) => updateRule({...rule, value : e.target.value})} />
        <button onClick={deleteRule}>Delete Rule</button>
        {isInvalid && <span style={{color : "red"}}>value required</span>}
    </div>
  )
}

export default Rules
