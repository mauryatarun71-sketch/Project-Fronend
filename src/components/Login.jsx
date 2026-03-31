import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';


const Login = () => {
  const nav=useNavigate()
  const schema = yup
    .object()
    .shape({

      email: yup.string().required().min(2).max(28),
      password: yup.string().required().min(8).max(18),

    });
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const handleResister = async (data) => {
    const res = await axios.post('http://localhost:9000/api/login', data)
    if (res?.data?.success == true) {
      Swal.fire({
        title: 'success!',
        text: res?.data?.message,
        icon:"success"
      });
      localStorage.setItem("token",JSON.stringify(res?.data?.token))
      nav("/create")
      reset()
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
      <div className="container-fluid background pt-5 pb-5">
        <div className="row">
          <div className="col-sm-2"></div>
          <div className="col-sm-4 rounded rounded-3 shadow">
            <img height="100%" width="100%" src="https://img.freepik.com/premium-vector/mobile-login-flat-design-vector-illustration_1288538-7549.jpg" alt="" />
          </div>
          <div className="col-sm-4 p-5 rounded rounded-3 shadow" >
            <div className='text-center' ><h1 >Login form</h1></div>
            <form onSubmit={handleSubmit(handleResister)}>


              <input {...register("email")} type="email" className='form-control mt-3 inp' placeholder='enter email' />
              {errors?.email && (<p className="text-danger mt-3">{errors?.email?.message}</p>)}
              <input {...register("password")} type="password" className='form-control mt-3 inp' placeholder='enter password' />
              {errors?.password && (<p className="text-danger mt-3">{errors?.password?.message}</p>)}
              <input type="submit" className='form-control mt-3 mb-5  background1 text-light' />
            </form>
            <p className=''>Already have an Account</p> <Link to="/resister">resister here</Link>
          </div>
          <div className="col-sm-2"></div>
        </div>
      </div>
    </>
  )
}

export default Login
