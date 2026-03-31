import React, { useState } from 'react'
import { GiHamburgerMenu } from "react-icons/gi"
import { GrDashboard } from "react-icons/gr";
import { FaUsers } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { Link } from 'react-router-dom';
import { MdOutlineRoundaboutRight } from "react-icons/md";
import { FaHireAHelper } from "react-icons/fa6";
const Layout = ({ children }) => {
    const [open, setOpen] = useState(true)
    //console.log(open,"####");
    const data = [
        {
            label: "Dashboard",
            icon: <GrDashboard style={{ fontSize: "25px" }} />,
            url: "/dashboard"
        },
        {
            label: "Search data",
            icon: <FaSearch style={{ fontSize: "25px" }} />,
            url: "/search"
        },
        
        {
            label: "About",
            icon: <MdOutlineRoundaboutRight style={{ fontSize: "25px" }} />,
            url: "/about"
        },
        {
            label: "Help",
            icon: <FaHireAHelper style={{ fontSize: "25px" }} />,
            url: "/help"
        }
    ]
    
    

    return (
        <>
            <div className="container-fluid">
                <div className="row">
                    <div className={`${open ? "col-sm-2" : "col-sm-1"} min-vh-100  text-light`} style={{background:"linear-gradient(to right ,rgb(22, 3, 88),rgb(30, 111, 126),rgb(25, 32, 70))"}}>
                        <ul className='list-unstyled'>
                            
                            {data?.map((item) => {
                                return (<>
                                    <Link to={item?.url} className='text-light'>
                                    {" "}
                                        <li className='mt-3'>
                                            {item?.icon}
                                            {open && <span className='ms-2 fw-bold'>{item?.label}</span>}
                                        </li>
                                    </Link>
                                </>)
                            })}
                        </ul>
                    </div>
                    <div className={`${open ? "col-sm-10" : "col-sm-11"}`} style={{background:"rgb(235, 244, 247)"}}>
                        <div className="row">
                            <div className="col-sm-12 mt-t">
                                <GiHamburgerMenu onClick={() => setOpen(!open)} style={{ fontSize: "25px" }} /> <br />
                               <div>{children}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Layout
