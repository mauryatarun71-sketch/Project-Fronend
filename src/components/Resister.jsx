    import React from 'react'
    import { useForm } from 'react-hook-form';
    import { yupResolver } from '@hookform/resolvers/yup';
    import * as yup from 'yup';
    import axios from 'axios';
    import Swal from 'sweetalert2';
    import { Link, useNavigate } from 'react-router-dom';
    import { useState } from 'react';

    const Resister = () => {
      const nav = useNavigate();
      //const [loading,setLoading]=useState(false);
      const schema = yup
        .object()
        .shape({
          name: yup.string().required().min(2).max(18),
          email: yup.string().required().min(2).max(28),
          password: yup.string().required().min(8).max(18),
          
        });
      const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
      });
      const handleResister = async (data) => {
        //  setLoading(true);
        const res = await axios.post("http://localhost:9000/api/resister", data)
        //console.log(res,"##########")
        if (res?.data?.success == true) {
          Swal.fire({
            title: "Resister",
            text: res?.data?.message,
            icon: "success"
          })
          nav("/login");
          reset();
        } else {
          Swal.fire({
            title: "Resister",
            text: res?.data?.message,
            icon: "error"
          })
        }
        // setLoading(false);
      }
      return (
        <>

          <div className="container-fluid background ">
            <div className="row pb-5 pt-5 ">
              <div className="col-sm-2"></div>
              <div className="col-sm-4 shadow rounded rounded-3" >
                <img style={{width:"100%",height:"100%"}} className='img-fluid' src="https://cdni.iconscout.com/illustration/premium/thumb/log-in-7964202-6381812.png" alt="" />
              </div>
              <div className="col-sm-4 p-5 rounded rounded-3 shadow" style={{ background: "" }}>
                <div className='text-center  ' ><h1 >Resister form</h1></div>
                <form onSubmit={handleSubmit(handleResister)}>

                  <input {...register("name")} type="text" className='form-control mt-3 inp' placeholder='enter name' />
                  {errors?.name && (<p className="text-danger mt-3">{errors?.name?.message}</p>)}
                  <input {...register("email")} type="email" className='form-control mt-3 inp' placeholder='enter email' />
                  {errors?.email && (<p className="text-danger mt-3">{errors?.email?.message}</p>)}
                  <input {...register("password")} type="password" className='form-control mt-3 inp' placeholder='enter password' />
                  {errors?.password && (<p className="text-danger mt-3">{errors?.password?.message}</p>)}
                  
                  <input type="submit" className='form-control mt-3 mb-5   text-light background1' />
                  
                </form>
                <p className=''>Already have an Account</p><Link to="/">login here</Link>
              </div>
              <div className="col-sm-2"></div>
            </div>
          </div>
        </>
      )
    }

    export default Resister
