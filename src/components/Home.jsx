import React, { useEffect } from 'react'
import Hedaer from './Hedaer'
import { useDispatch, useSelector } from 'react-redux'
import { getAllTask } from '../features/task/taskSlice';
import { getAllUser } from '../features/employee/empSlice';

const Home = () => {
  const { empwa } = useSelector(state => state.employee);
  const { taskData } = useSelector(state => state.task);
  const dispatch=useDispatch();

  useEffect(() => {
    dispatch(getAllTask());
    dispatch(getAllUser());
  }, []);

  return (
    <>
      <Hedaer />
      <div className='container mt-5'>
        <div className="row">
          <div className="col-12">
            <h2>Home Page</h2>
          </div>
          <div className="col-12 d-flex flex-wrap py-3">
            <div className="col-4 d-flex justify-content-center border border-1">
              <div>Employees</div>
              <div>: {empwa.length}</div>
            </div>
            <div className="col-4 d-flex justify-content-center border border-1">
              <div>tasks</div>
              <div>: {taskData.length}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
