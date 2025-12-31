import React, { useContext } from 'react'
import './Login.css'
import toast from 'react-hot-toast';
import { useState } from 'react';
import { login } from '../../Service/AuthService.js';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../Context/AppContext.jsx';



function Login() {

    const{setAuthData}=useContext(AppContext);

   const navigate= useNavigate();
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({
        email: '',
        password: ''
    });

    const onChangeHandler = (e) => {
        setData({
            ...data,
            [e.target.id]: e.target.value
        });
    }

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try{
           const response= await login(data);
           if(response.status===200)
           {
            toast.success("Login Successful");
            localStorage.setItem("token",response.data.token);
            localStorage.setItem("role",response.data.role);
            setAuthData(response.data.token,response.data.role);
            navigate('/dashboard');
           }


        }catch(error)
        {
            console.log(error);
            toast.error("Email Password is incorrect");
        }finally
        {
            setLoading(false);
        }
    }

    return (
        <div className="bg-light d-flex align-items-center justify-content-center vh-100 login-background">
            <div className="card shadow-lg w-100" style={{maxWidth: '480px'}}>
                <div className="card-body">

                    <div className="text-center">
                        <h1 className="card-title">Sign in</h1>
                        <p className="card-text text-muted">Sign in to continue to Billing Software</p>

                    </div>
                    <div className="mt-4">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-4">
                                <label htmlFor="email" className="form-label text-muted">
                                    Email address
                                </label>
                                <input
                                    type="text"
                                    id="email"
                                    className='form-control'
                                    placeholder='Enter your email'
                                    onChange={onChangeHandler}
                                    value={data.email}
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="password" className="form-label text-muted">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    className='form-control'
                                    placeholder='Enter your password'
                                     onChange={onChangeHandler}
                                    value={data.password}
                                />
                            </div>
                           <div className="d-grid">
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Signing In...' : 'Sign In'}
                            </button>
                            
                           </div>
                        </form>
                    </div>

            </div>
            </div>
        </div>
    )
}

export default Login
