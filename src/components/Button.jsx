import React from 'react'

const Button = ({ title, backgroundColor, border, padding, color, test }) => {
  return (
    <><div>
        
    </div>
      <button className={`${backgroundColor} ${border} ${padding} ${color}` } onClick={test}>
        {title}
      </button>
      <div className={`${backgroundColor} ${border} ${padding}`}>
    {title}
      </div>
    </>
  )
}

export default Button