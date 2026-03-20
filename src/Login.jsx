import { useState } from "react";

function Login() {
  const [pwd1, setPwd1] = useState("");
  const [pwd2, setPwd2] = useState("");
  const [same,setSame] = useState(true);

  function handleChange1(e){
    setPwd1(e.target.value)
    
  };

   function handleChange2(e){
    setPwd2(e.target.value)
     if(pwd1 == e.target.value){
        setSame(true);
        console.log("Passwords match");
    }
    else{
        setSame(false);
        console.log("Doesn't Match");
    }
  };
   
  

  return (
    <div>
      <form className="my-5" style={{ width: "50%", margin: "auto" }}>
        <div className="mb-3">
          <label  className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            
          />
        </div>
        <div className="mb-3">
          <label  className="form-label">
            Password
          </label>
          <input
            type="password"
            className="form-control"
            onChange={handleChange1}
          />
        </div>
        <div className="mb-3">
          <label  className="form-label">
            Re-Enter Password
          </label>
          <input
            type="password"
            className="form-control"
            onChange={handleChange2}
          />
        </div>
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            
          />
          <label className="form-check-label" >
            Agree to terms and conditions
          </label>
        </div>
        
        {!same && <p>Doesn't match</p>}
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}
export default Login;
