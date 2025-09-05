import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import { handleError, handleSucess } from '../utils/utils';

function Signup() {
    const navigate = useNavigate();

    const [signupInfo, setSignupInfo] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) =>{
        const {name, value} = e.target;
        console.log(name, value);
        const copySignupInfo = {...signupInfo};
        copySignupInfo[name] = value;
        setSignupInfo(copySignupInfo);
    }

    const handleSignup = async(e) =>{
        e.preventDefault();
        const {name, email, password} = signupInfo;
        if (!name || !email || !password) {
            return handleError('all field are required');
        }

        try {
            const url = "http://localhost:8000/auth/signup";
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(signupInfo)
            });
            const result = await response.json();
            const {success, message, error} = result;
            if (success) {
                handleSucess(message);
                setTimeout(() => {
                    navigate('/login');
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
    <div className='w-screen h-screen flex justify-center items-center'>
        <h1>Signup</h1>
        <form onSubmit={handleSignup} className='flex flex-col gap-4'>
            <div className='flex gap-4'>
                <label htmlFor='name'>Name</label>
                <input onChange={handleChange} value={signupInfo.name} name='name' autoFocus type='text' placeholder='write your name here' />
            </div>
            <div className='flex gap-4'>
                <label htmlFor='email'>email</label>
                <input onChange={handleChange} value={signupInfo.email} name='email' type='email' placeholder='write your email here' />
            </div>
            <div className='flex gap-4'>
                <label htmlFor='password'>password</label>
                <input onChange={handleChange} value={signupInfo.password} name='password' type='password' placeholder='write your password here' />
            </div>

            <button type='submit'>Signup</button>
            <span>Already have an account ? <Link to="/login">Login</Link></span>
        </form>
        <ToastContainer/>
    </div>
  )
}

export default Signup
