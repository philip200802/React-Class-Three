import React from 'react'
import Home from './Home'
import Button from './components/Button'
import Solve from './Solve'
const App = () => {
  // const test1 = () =>{
  //   alert(`I am the multiply button`)
  // }
  //  const test2 = () =>{
  //   alert(`I am the Addition button`)
  // }
  //  const test3 = () =>{
  //   alert(`I am the subtraction button`)
  // }
  return (

<>
<Solve></Solve>
{/* <Button></Button> */}
 {/* <Home></Home>  */}
 {/* <Button title= 'Subtract' backgroundColor = 'bg-warning' border='border border-none' padding= ' px-4 py-3' color= 'text-white' test ={test3}></Button>
<Button title= 'Add' backgroundColor= 'bg-danger'border='border border-none' padding= ' px-4 py-3' color= 'text-white' test ={test2}></Button>
<Button title = 'Multiply' backgroundColor= 'bg-success' border='border border-none' padding= ' px-4 py-3' color= 'text-white' test ={test1} ></Button>  */}

<div title='card' backgroundColor='red' ></div>
    </>

  )
}

export default App