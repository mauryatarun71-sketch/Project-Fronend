import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
    const [token,setToken]=useState('')
    const location=useLocation();
    useEffect(()=>{
     const data= JSON.parse(localStorage.getItem("token"));
     setToken(data);
    },[location.pathname])
    //console.log(token,"##########")
    const handleLogOut=()=>{
       localStorage.removeItem("token")
    }
    return (

        <>
        <div className="container-fluid bg-light">
            <div className="row">
                <div className="col-sm-4">
                                <nav className="navbar navbar-expand-lg bg-body-tertiary ">
                <div className="container-fluid">
                    
                    <a className="navbar-brand" href="#">
                        <h1 className='text-light'></h1>
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse  text-light" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            
                            {!token ? <>
                            <li className="nav-item text-light ">
                                <Link className="nav-link active text-light" aria-current="page" to="/">
                                 <h5>Home</h5>
                                </Link>
                            </li>
                            <li className="nav-item text-light ">
                                <Link className="nav-link active text-light" aria-current="page" to="/login">
                                 <h5>LOGIN</h5>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active text-light" aria-current="page" to="/resister">
                                 <h5>REGISTER</h5>
                                </Link>
                            </li>
                            </>
                             : <>
                             <li className="nav-item ">
                                <Link className="nav-link active text-light" aria-current="page" to="/create">
                                 <h5>Create</h5>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active text-light" aria-current="page" to="/view">
                                 <h5>View</h5>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active text-light" aria-current="page" to="/edit">
                                 <h5>Edit</h5>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link active text-light" aria-current="page" to="/" onClick={handleLogOut}>
                                 <h5>log-out</h5>
                                </Link>
                            </li>
                             </>}
                            
                            
                        </ul>
                        
                    </div>
                </div>
            </nav>
                </div>
                <div className="col-sm-4 text-center">
                    <span className='text-center nav' style={{fontSize:"50px"}}>TODO APP</span>
                </div>
                <div className="col-sm-4">
        
                </div>
            </div>
        </div>


        </>
    )
}

export default Navbar
