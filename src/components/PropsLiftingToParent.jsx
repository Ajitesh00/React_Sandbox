import React from 'react'

const PropsLiftingToParent = ({onSendMessage}) => {
  return (
    <div>
        <button onClick={() => onSendMessage("Hello From Child") }>
        Send message to parent</button>
    </div>
  )
}

export default PropsLiftingToParent;
