import { useState } from "react";
import {useNavigate} from 'react-router-dom'
function Login() {

    const[username, setusername] = useState('');
    const[password,setpassword] =useState('');
    const navigate =useNavigate();  //for navigation on clicking button
    function onUsernameChange($event){
      console.log($event.target.value);
      setusername($event.target.value);
    }
    // creating function for password
    const onPasswordChange= ($event) =>{
        setpassword($event.target.value);  
    }
    function onLoginClick(){
        console.log("Login clicked",username,password);
      
        
        navigate('/');
    }

return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="card p-4 shadow" style={{ width: '100%', maxWidth: '400px' }}>
                <h3 className="text-center mb-4">Login</h3>
                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input type="text"className="form-control"onChange={onUsernameChange}value={username}/>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password"className="form-control"onChange={onPasswordChange}value={password}/>
                </div>
                <div className="d-flex justify-content-between">
                    <button className="btn btn-primary" onClick={onLoginClick}>Login</button>
                    <button className="btn btn-secondary" onClick={() => navigate(-1)}>Back</button>
                </div>
            </div>
        </div>
    );
}

export default Login;