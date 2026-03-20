import { useEffect, useState } from "react";

function Content() {
  const [content, setContent] = useState([
    {
      id: 1,
      name: "Dr.Dooms",
    },
    {
      id: 2,
      name: "Tony Stark",
    },
    {
      id: 3,
      name: "Kick Buttaski",
    },
    {
      id: 4,
      name: "Perry the platypus",
    },
  ]);
  const[dummy, setDummy]=useState(true);

  function handleDelete(id) {
    const newcontent = content.filter((content) => content.id != id);
    setContent(newcontent);
    console.log(item.id)
  }

    useEffect(() => {
    console.log('Arangam athiratumae');
    console.log(content);
    console.log(dummy);
  });

return(
  <div>
    <table>
      <thead  className="table table-dark table-hover"> 
        <tr className="table-primary">
          <th>id</th>
          <th>Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {content.map((item) =>  
         <tr className="table-primary" key={item.id}>
        <td>{item.id}</td>
        <td>{item.name}</td>
        <td ><button onClick={()=> handleDelete(item.id)}>delete</button></td>
      </tr>
      )}
     
      </tbody>
    </table>
    <button onClick={() => setDummy(false)}>Dummy</button>
  </div>
  
)
}
export default Content;
