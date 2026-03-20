import { useState,useEffect } from "react";

function Fetch(){

    const [data,setData]=useState([]); 
    const [error,setError]=useState(null);

        useEffect(() => {
            setTimeout(() => (
        fetch('https://jsonplaceholder.typicode.com/users')
        .then(response=>{
            if(!response.ok){
                throw Error("No data found");
            }
            console.log(response);
            return response.json()
        })
        .then(data=>{console.log(data); setData(data)})
        .catch((error)=>{
            console.log(error.message);
            setError(error);
        })
        ),1000);
      },[]);
       
      if(!data){
        return(
            <>
            <p>Loading.....</p>
            <p>{error.message}</p>
            </>
        )
      }

      return(
        <div className="my-4"style={
                {border:"1px solid #3c3c3c",
                    alignContent:"center",
                    margin:"auto",
                }
            }>  
        <table className="table table-dark table-hover">
            <thead >
                <tr className="table-primary">
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                </tr>
            </thead>
            <tbody>
                {data.map((item) => (
                    <tr className="table-primary" key={item.id}>  
                          <td>{item.name}</td>
                          <td>{item.email}</td>
                          <td>{item.phone}</td>
                        </tr>
                ))}
            </tbody>
        </table>
        
        </div>
      );

}
export default Fetch;