import React from 'react'
import { addUser } from '../../Service/UserService';
import { toast } from 'react-hot-toast';
import { useState } from 'react';


function UserForm({setUsers}) {

    const[loading,setLoading]=useState(false);
    const[data,setData]=useState({
        name:"",
        email:"",
        password:"",
        role:"ROLE_USER"
    });
    const onChangeHandler=(e)=>{
        setData({
            ...data,
            [e.target.name]:e.target.value
        });
    }

    const onSubmitHandler=async(e)=>{
        e.preventDefault();
        try{
            setLoading(true);
            const response=await addUser(data);
            setUsers((prevUsers)=>[...prevUsers,response]);
            toast.success("User added successfully");
            setData({
                name:"",
                email:"",
                password:"",
                role:"ROLE_USER"
            });
        }
        catch(e)
        {
            console.error("Error adding user:",e);
            toast.error("Failed to add user. Please try again later.");
        }
        finally{
            setLoading(false);
        }   
    }

    return (
         
        <div className="container mt-3">
            <div className="row justify-content-center">
                <div className="col-md-12 ">
                    <div className="card">
                        <div className="card-body">
                            <form onSubmit={onSubmitHandler}>

                                <div className="mb-3">

                                    <label htmlFor="categoryName" className="form-label"> Name</label>
                                    <input type="text" 
                                    className="form-control" 
                                    id="categoryName" 
                                    name='name'
                                    placeholder="eg:Sanjay"
                                    onChange={onChangeHandler} 
                                    value={data.name}/>
                                    </div>

                                    <div className="mb-3">

                                    <label htmlFor="email" className="form-label">E-mail</label>
                                    <input type="email" 
                                    className="form-control" 
                                    name='email'
                                    id="email" 
                                    placeholder="Sanjay@123.com" 
                                     onChange={onChangeHandler} 
                                    value={data.email}/>
                                    </div>

                                     <div className="mb-3">

                                    <label htmlFor="password" className="form-label">password</label>
                                    <input type="password" 
                                    className="form-control" 
                                    name='password'
                                    id="password" 
                                    placeholder="*****" 
                                     onChange={onChangeHandler} 
                                    value={data.password}/>
                                    </div>




                                <button type="submit" className="btn btn-warning w-100"disabled={loading}>
                                    {loading ? "Adding User..." : "Add User"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserForm
