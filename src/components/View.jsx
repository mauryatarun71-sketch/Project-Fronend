import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import Layout from '../Dashboard/Layout';

const View = () => {
  const nav=useNavigate()
  const [data, setData] = useState([]);
  useEffect(() => {
    fetchData();
  }, [])
  const fetchData = async () => {
    const token = JSON.parse(localStorage.getItem("token"))
    const res = await axios.get("http://localhost:9000/api/get-todo", {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
    // console.log(res,"###########")
    if (res?.data?.success) {
      setData(res?.data?.data)
    }
  }
  //console.log(data);
  const handleDelete=async(_id)=>{
  // alert(_id,"okkk")
  const token = JSON.parse(localStorage.getItem("token"))
   const res=await axios.delete(`http://localhost:9000/api/del-todo/${_id}`,{
    headers: {
        'Authorization': `Bearer ${token}`
      }
  })
  if(res){
    Swal.fire({
      title: 'delte to-do!',
      text: res?.data?.message,
      icon:"success"
    })
    fetchData()
  }else{
    Swal.fire({
      title: 'delte to-do!',
      text: res?.data?.message,
      icon:"error"
    })
  }
  }
  
   const handleUpdate = (items) => {
   // console.log(items);
    
        nav("/edit", { state: { items } })
        
    }
 
  
  
  return (

    <>
    <Layout>
      <div className="row">
        <div className="col-sm-4">
          
        </div>
        <div className="col-sm-4"></div>
        <div className="col-sm-4"></div>
      </div>
      <div className="row background  pb-5  " >
        
        <div className="col-sm-12">
          <table className='table'>
            <thead className='table table-info'>
              <tr>
                <th>S.N</th>
                <th>Name</th>
                <th>Status</th>
                <th>action</th>
              </tr>
            </thead>
            <tbody >
              
              {data?.map((item,index)=>{
                return (
                  <>
                  <tr >
                    <td className='bg-light'>{item?._id}</td>
                    <td className='bg-light'>{item?.name}</td>
                    <td className='bg-light'>{item?.status}</td>
                    
                    <td>
                      <button onClick={()=>handleDelete(item?._id)} className='btn btn-danger text-light me-2'>del</button>
                      <button onClick={()=>handleUpdate(item)} className='btn btn-warning text-light me-2'>Edit</button>
                    </td>
                  </tr>
                  </>
                )
              })}
              
            </tbody>
          </table>
        </div>
       
      </div>
      </Layout>
    </>
  )
}

export default View
