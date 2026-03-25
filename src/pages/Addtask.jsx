import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { createTask, deleteTask, getAllTask } from '../features/task/taskSlice';
import Hedaer from '../components/Hedaer';
import { getAllUser } from '../features/employee/empSlice';

const Addtask = () => {
    const [task, setTask] = useState({});
    const { loading, taskData, error } = useSelector(state => state.task);
    const employees = useSelector(state => state.employee.empwa);
    console.log(employees);
    const dispatch = useDispatch();
    const handleChange = (e) => {
        const { name, value } = e.target;
        setTask({ ...task, [name]: value });
    }
    const handelSubmit = (e) => {
        e.preventDefault();
        dispatch(createTask(task));
        setTask({});
    }
    const handeldelete=(id)=>{
        dispatch(deleteTask(id));
        dispatch(getAllTask());
        dispatch(getAllUser());
    }
    useEffect(() => {
        dispatch(getAllTask());
        dispatch(getAllUser());
    }, [])
    return (
        <>
            <Hedaer />
            <div className="container">
                <div className="row justify-content-center my-5">
                    <div className="col-md-4">
                        <h2>Add Tasks</h2>
                        <form action="" method='post' onSubmit={handelSubmit}>
                            <div className='my-2'>
                                <label htmlFor="task" className='form-label'>Task Name</label>
                                <input type="text" className='form-control' name='name' onChange={handleChange} value={task.name || ''} />
                            </div>
                            <div>
                                <select
                                    name="employeeId"
                                    id=""
                                    value={task.employeeId || ""}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="" selected disabled>
                                        -- Select Employee --
                                    </option>
                                    {employees.map((emp) => {
                                        return (
                                            <option className='text-dark' key={emp.id} value={emp.id}>
                                                {emp.fname + " " + emp.lname}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                            <button className='btn btn-outline-primary my-2'>Add</button>
                        </form>
                    </div>
                </div>
                <div className="row justify-content-center my-5">
                    <div className="col-md-6">
                        <table className='table table-bordered table-striped table-hover'>
                            <thead>
                                <tr>
                                    <th>Sr.No</th>
                                    <th>Task Name</th>
                                    <th>Assigned To</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    loading
                                        ? <tr>
                                            <td className='text-center' colSpan={4}>Loading</td>
                                        </tr>
                                        : taskData.length > 0
                                            ? taskData.map((val, i) => {
                                                return (
                                                    <tr key={val.id}>
                                                        <td>{i + 1}</td>
                                                        <td>{val.name}</td>
                                                        <td>
                                                            {employees.find((emp) => emp.id === val.employeeId)
                                                                ?.fname || "Not Found"}
                                                        </td>
                                                        <td>
                                                            <button type='button' className='btn btn-outline-danger' onClick={()=> handeldelete(val.id)}>Delete</button>{" "}
                                                            <button type='button' className='btn btn-outline-success'>Edit</button>
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                            : <tr>
                                                <td className='text-center' colSpan={4}>Data Not Found</td>
                                            </tr>
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Addtask
