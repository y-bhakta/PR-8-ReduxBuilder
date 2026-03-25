import React, { useEffect } from 'react'
import Hedaer from '../components/Hedaer'
import { useDispatch, useSelector } from 'react-redux';
import { getAllTask } from '../features/task/taskSlice';

const Mytask = () => {
  const { taskData } = useSelector(state => state.task);
  const { user } = useSelector(state => state.auth);
  const dispatch=useDispatch();
  useEffect(() => {
    dispatch(getAllTask());
  }, []);
  return (
    <>
      <Hedaer />
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2>All My Tasks Below...</h2>
            <h3>User: {user.fname+" "+user.lname}</h3>
          </div>
          <div className="col-12 d-flex justify-content-center my-3">
            <div className="col-md-6">
              <table className='table table-bordered table-striped table-hover'>
                <thead>
                  <tr>
                    <th>Sr.No</th>
                    <th>Task Name</th>
                  </tr>
                </thead>
                <tbody>
                  {
                    taskData.map((val, i) => {
                      return (
                        val.employeeId == user.id
                          ? <>
                            <tr>
                              <td>{i+1}</td>
                              <td>{val.name}</td>
                            </tr>
                          </>
                          : <></>
                      )
                    })
                  }
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Mytask
