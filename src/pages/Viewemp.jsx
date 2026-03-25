import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { deactiveEmployee, getAllUser, setEditEmp } from '../features/employee/empSlice';
import { useNavigate } from 'react-router-dom';
import Hedaer from '../components/Hedaer';

const Viewemp = () => {
  const list = useSelector(state => state.employee.empwa);
  const dispatch = useDispatch();
  const navigator=useNavigate();

  const handleEdit = (id) => {
    let emp = list.find(emp => emp.id == id);
    dispatch(setEditEmp(emp));
    navigator('/add-emp');
  }
  const deactive=(id)=>{
    let data=list.find(val=>val.id==id); 
    dispatch(deactiveEmployee(data));
    dispatch(getAllUser());
  }

  useEffect(()=>{
    dispatch(getAllUser());
  },[])
  return (
    <>
    <Hedaer/>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <table className='table table-bordered table-striped table-hover caption-top'>
              <caption className='fw-bold fs-5 text-center'>Add Employee Data</caption>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {
                  list.map((emp, index) => {
                    const { id, fname, lname, email, department, role, isActive } = emp;
                    return (
                      <tr key={id} className='text-center align-middle'>
                        <td>{index + 1}</td>
                        <td>{fname + " " + lname}</td>
                        <td>{email}</td>
                        <td>{department}</td>
                        <td>{role}</td>
                        <td className='d-flex gap-2 justify-content-center'>
                          <button className='btn btn-danger' type='button' onClick={() => deactive(id)}>DeActive</button>
                          <button className='btn btn-warning' type='button' onClick={() => handleEdit(id)}>Change Details</button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default Viewemp
