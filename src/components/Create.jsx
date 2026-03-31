import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import Layout from "../Dashboard/Layout"

const Create = () => {
  const nav=useNavigate()
  const schema = yup
    .object()
    .shape({

      name: yup.string().required().min(2).max(28),
      status: yup.string().required().min(8).max(18),



    });
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const handleResister = async (data) => {
    //console.log(data,"##########")
   const token= JSON.parse(localStorage.getItem("token"))
    const res = await axios.post('http://localhost:9000/api/create-todo', data ,{
      headers:{
        'Authorization':`Bearer ${token}`
      }
    });
    //console.log(res,"#########")
    
    if (res?.data?.success == true) {
      Swal.fire({
        title: 'success!',
        text: res?.data?.message,
        icon:"success"
      });
      
      nav("/view")
    }else{
      Swal.fire({
        title: 'Login!',
        text: res?.data?.message,
        icon:"error!"
      })
    }
  }
  return (
    <>
    <Layout>
      <div className="container-fluid background pt-5 pb-5">
        <div className="row background" >
          <div className="col-sm-2"></div>
          <div className="col-sm-4 shadow" style={{ background: "url()" }}>
            <img className='img-fluid' style={{width:"100%",height:"100%"}} src="https://cdni.iconscout.com/illustration/premium/preview/todo-list-6114062-5059486.png?f=webp&h=700" alt="" />
          </div>
          <div className="col-sm-4 p-5 rounded rounded-3 shadow" >
            <div className='text-center' ><h1 >Create Todo form</h1></div>
            <form onSubmit={handleSubmit(handleResister)}>


              <input {...register("name")} type="text" className='form-control mt-3 inp' placeholder='Enter your task' />
              {errors?.name && (<p className="text-danger mt-3">{errors?.name?.message}</p>)}
              <input {...register("status")} type="text" className='form-control mt-3 inp' placeholder='Enter your Status' />
              {errors?.status && (<p className="text-danger mt-3">{errors?.status?.message}</p>)}
              
              <input type="submit" className='form-control mt-3 mb-5 btn btn background1 text-light' />
            </form>
            <p className='text-light'>Already have an Account</p> <Link to="/resister">resister here</Link>
          </div>
          <div className="col-sm-2"></div>
        </div>
      </div>
      </Layout>
    </>
  )
}

export default Create