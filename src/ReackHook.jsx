import {useState,useEffect} from 'react';

function ReactHook(){
const [count , setCount]=useState(0);



const incrementCounter =() => {
    setCount(count => count +1);
};
const decrementCounter =() => {
    setCount(count => count -1);
};

useEffect(() =>{
    console.log('Whistle parakkatumae')
});

return(
    <div>
    <h1>Oh my god yeppo</h1>
    <h2>Count={count}</h2>
    <button onClick={incrementCounter}>+</button>
    <button onClick={decrementCounter}>-</button>
    </div>
)
}
export default ReactHook;
