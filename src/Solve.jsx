import React, { useEffect, useState } from 'react'

const Solve = () => {
    const [foods, setFoods] = useState(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        fetch('https://music-api-6.onrender.com/songs')
            .then(res => res.json())
            .then(result => {
                setFoods(result)
                setIsLoading(false)
            })
            .catch(err => {
                console.log(err);

            })
    }, [])
    return (
        <>
            {
                isLoading ? <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div> : (
                    <div>
                        {foods.map(food =>
                        (

                            // <img src={food.image} alt={food.title} width='200px' height='200px' />      
                            <p>{food.id}. {food.title} by {food.artist}</p>

                        )
                        )}
                        get data from the api and display it here
                    </div>
                )
            }

        </>
    )
}

export default Solve