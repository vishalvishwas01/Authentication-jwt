import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError, handleSucess } from '../utils/utils';

function Login() {
    const navigate = useNavigate();

    const [loginInfo, setLoginInfo] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) =>{
        const {name, value} = e.target;
        console.log(name, value);
        const copyLoginInfo = {...loginInfo};
        copyLoginInfo[name] = value;
        setLoginInfo(copyLoginInfo);
    }

    const handleLogin = async(e) =>{
        e.preventDefault();
        const {email, password} = loginInfo;
        if (!email || !password) {
            return handleError('all field are required');
        }

        try {
            const url = "http://localhost:8000/auth/login";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginInfo)
            });
            const result = await response.json();
            const {success, message, jwtToken, name, error} = result;
            if (success) {
                handleSucess(message);
                localStorage.setItem('token', jwtToken);
                localStorage.setItem('name', name);
                setTimeout(() => {
                    navigate('/home');
                }, 1000);
            } else if (error){
                const details = error?.details[0].message;
                handleError(details);
            } else if (!success){
                handleError(message);
            }
            console.log(result);
        } catch (error) {
            handleError(error)
        }
    }

  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center'>
        <h1>Login</h1>
        <form onSubmit={handleLogin} className='flex flex-col gap-4'>
            <div className='flex gap-4'>
                <label htmlFor='email'>email</label>
                <input onChange={handleChange} value={loginInfo.email} name='email' type='email' placeholder='write your email here' />
            </div>
            <div className='flex gap-4'>
                <label htmlFor='password'>password</label>
                <input onChange={handleChange} value={loginInfo.password} name='password' type='password' placeholder='write your password here' />
            </div>

            <button type='submit'>Login</button>
            <span>Don't have an account ? <Link to="/signup">Signup</Link></span>
        </form>
        <ToastContainer/>
    </div>
  )
}

export default Login
