import { useEffect,useState } from "react";

function ReactEffect( ){
    const [numbers,setNumbers]=useState([1,2,3,4]);
     
    const [evencount,setEvenCount]=useState(0);


    useEffect(()=>{
          const evencount=numbers.filter(num => num%2 === 0 ).length
          setEvenCount(evencount);
    },
    [numbers]
);

    const addRandom = ()=>{
         const random = Math.floor(Math.random() * 10);
         setNumbers(prev=> [...prev,random]);
    };

return(
    <div>
        {/* <h1>Valthukkal Valthukkal</h1> */}
        <h2>Number{numbers.join(",")}</h2>
        <h2>EvenCount{evencount}</h2>
        <button onClick={addRandom}>Click</button>
    </div>
);
}
 export default ReactEffect;