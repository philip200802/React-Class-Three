import React, { useEffect, useState } from 'react'

const Solve = () => {
  const [foods, setFoods] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=>{
        fetch('https://mongotest2026.vercel.app/api/foods')
        .then(res => res.json())
        .then(result=> {
            setFoods(result.data)
            setIsLoading(false)
        })
        .catch(err=>{
            console.log(err);
            
        })
    }, [])
    return (
  <>
{
  isLoading?  <div className="spinner-border" role="status">
  <span className="visually-hidden">Loading...</span>
  </div>: (
    <div>
        {foods.map(food=>
            (
                <p>{food.id}. {food.name}</p>
            )
        )}
    </div>
  )
}
  
    </>
  )
}

export default Solve