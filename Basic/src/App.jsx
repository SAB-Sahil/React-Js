import { useRef, useState } from 'react'
import Card from './Card';


function App() {
  const [count, setCount] = useState(1)
  const add = () => {
    setCount((prev) => prev + 1)
    console.log("C1 :", count);
    
    setCount((prev) => prev + 1)
    console.log("C2 :", count);
    setCount(count+1)
    console.log("C2 :", count);
  }

  const renderCount = useRef(0);

  const rf = () => {
    console.log("rf" , renderCount.current);
    
  renderCount.current++;
  }

  return (
    <>
    <div className='p-10 bg-amber-200'>
      {2+2}
     <button onClick={add}>Add</button>
     <div>Count is: {count}</div>
     

      <Card  name={"san"} />
     </div>

      <p>Render count: {renderCount.current}</p>;
      <button onClick={rf}>Add</button>
    </>
  )
}

export default App
