import {useState} from "react";
function App(){
  const [name,setName] =useState("");
  const [email,setEmail] =useState("");
  const [dob,setDob] =useState("");
  const [mobile,setMobile] =useState("");
  const [show,setShow] =useState(false);
  function handelSubmit(e){
    e.preventDefault();
    setShow(true);
  }
  return(
    <div>
      <form onSubmit={handelSubmit}>
        Name: <input type="text" onChange={(e)=>setName(e.target.value)} />
        email: <input type="email" onChange={(e)=>setEmail(e.target.value)} />
        dob: <input type="date" onChange={(e)=>setDob(e.target.value)} />
        mobile: <input type="tel" onChange={(e)=>setMobile(e.target.value)} />
        <button type="submit">Register</button>
      </form>
      {show&&
      (
        <div>
          <p>Name:{name}</p>
          <p>email:{email}</p>
          <p>dob:{dob}</p>
          <p>mobile:{mobile}</p>
        </div>
      )}
    </div>
  );
}
export default App;