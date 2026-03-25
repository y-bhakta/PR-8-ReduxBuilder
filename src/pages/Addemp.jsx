import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createUser, updateEmployee } from '../features/employee/empSlice';
import { useNavigate } from 'react-router-dom';
import Hedaer from '../components/Hedaer';
const Addemp = () => {
    const [employee, setEmployee] = useState({});
    const {editdata}=useSelector(state=> state.employee);
    const navigator = useNavigate();
    const dispacth = useDispatch();
    
    const handelChange = (e) => {
        const { name, value } = e.target;
        let emp = { ...employee, [name]: value };
        setEmployee(emp);
    }
    const handelSubmit = (e) => {
        e.preventDefault();       
        if(employee.id){
            console.log('updating..');            
            dispacth(updateEmployee(employee));
            navigator('/view-emp');
        }else{
            dispacth(createUser(employee));
        }
        setEmployee({});
    }

    useEffect(() => {
        setEmployee(editdata);
    }, [])

    return (
        <>
            <Hedaer/>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <form method='post' onSubmit={handelSubmit}>
                            <div className='mb-2'>
                                <label htmlFor="fname">First Name</label>
                                <input type="text" onChange={handelChange} value={employee.fname || ''} name='fname' id='fname' className='form-control' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="lname">Last Name</label>
                                <input type="text" onChange={handelChange} value={employee.lname || ''} name='lname' id='lname' className='form-control' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="email">Email</label>
                                <input type="email" onChange={handelChange} value={employee.email || ''} name='email' id='email' className='form-control' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="password">Password</label>
                                <input type="password" onChange={handelChange} value={employee.password || ''} name='password' id='password' className='form-control' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="department">Department Name</label>
                                <input type="text" onChange={handelChange} value={employee.department || ''} name='department' id='department' className='form-control' />
                            </div>
                            <div className='mb-2'>
                                <label htmlFor="salary">Salary</label>
                                <input type="number" onChange={handelChange} value={employee.salary || ''} name='salary' id='salary' className='form-control' />
                            </div>
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Addemp
