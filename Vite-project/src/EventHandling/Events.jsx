// function Parent() {
//   const handleParentClick = () => alert("Parent clicked");

//   return (
//     <div onClick={handleParentClick}>
//       <Child />
//     </div>
//   );
// }

// function Child() {
//   const handleChildClick = () => alert("Child clicked");

//   return <button onClick={handleChildClick}>Click Me</button>;
// }
//   export default Parent;
import React, { useState } from 'react'

const Events = () => {
  const [num,setNum] = useState(0);
  const inc = () => {
    setNum(num+1)
  }
  const dec = () => {
    if(num>0){
      setNum(num-1)
    }
  }
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={inc}>Increment</button>
      <button onClick={dec}>Decrement</button>
    </div>
  )
}

export default Events