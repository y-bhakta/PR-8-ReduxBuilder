import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { userlogin } from '../features/auth/userAuth';

const Login = () => {
    const[loginuser,setLoginuser]=useState({});
    const dispatch=useDispatch();
    const handelchange=(e)=>{
        const {name,value}=e.target;
        setLoginuser({...loginuser,[name]:value});
    }
    const handelSubmit=(e)=>{
        e.preventDefault();       
        dispatch(userlogin(loginuser));
    }
    return (
        <>
            <div className="container my-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form action="" method='post' onSubmit={handelSubmit}>
                            <div>
                                <label htmlFor="email" className='form-label'>Email</label>
                                <input type="email" name='email' placeholder='Enter Email...' className='form-control' onChange={handelchange} />
                            </div>
                            <div>
                                <label htmlFor="password" className='form-label'>Password</label>
                                <input type="password" name='password' placeholder='Enter password...' className='form-control' onChange={handelchange} />
                            </div>
                            <button className='btn btn-outline-primary my-3' type='submit'>Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login
