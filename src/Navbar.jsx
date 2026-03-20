function Navbar(){
    function Login() {
       const showAlert = () => {
    alert("Vaalthukkal Vaalthukkal");
  };

    }
    return(
<nav>
    <h2>Lets Go</h2>
     <button onClick={showAlert}>Login</button>
    
</nav>
    );
}
export default Navbar