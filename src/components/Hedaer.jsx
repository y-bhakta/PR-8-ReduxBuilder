import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Hedaer = () => {
    const { user } = useSelector(state => state.auth);
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container">
                    <Link className="navbar-brand" to="/">Navbar</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                            </li>
                            <li className="nav-item dropdown">
                                <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Dropdown
                                </Link>
                                <ul className="dropdown-menu">
                                    {
                                        user.role == "Admin"
                                            ? <>
                                                <li><Link className="dropdown-item" to="/add-emp">Add Emp</Link></li>
                                                <li><Link className="dropdown-item" to="/view-emp">View Emp</Link></li>
                                                <li><Link className="dropdown-item" to="/add-task">Add Task</Link></li>
                                            </>
                                            : <li><Link className="dropdown-item" to="/my-task">My Task</Link></li>
                                    }
                                </ul>
                            </li>
                        </ul>
                        <form className="d-flex" role="search">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                            <button className="btn btn-outline-success" type="submit">Search</button>
                        </form>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Hedaer
