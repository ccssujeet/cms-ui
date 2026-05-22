import React from 'react'

const CommonButton = ({ onClick, children, className, disabled, style }) => {
  return (
    <>
      <button className={className} style={style} onClick={onClick} disabled={disabled}>
        {children}
      </button>
    </>
  )
}

export default CommonButton
