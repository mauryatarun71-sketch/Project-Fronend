import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2'
import { useEffect } from 'react';
import Layout from '../Dashboard/Layout';

const Edit = () => {
  const nav = useNavigate()
  const location = useLocation()
  // console.log(location);
  const { name, status, _id } = location.state.items
  // console.log(name,status);



  useEffect(() => {
    setValue("name", name)
    setValue("status", status)

  })
  const schema = yup
    .object()
    .shape({

      name: yup.string().required().min(2).max(28),
      status: yup.string().required().min(8).max(18),



    });
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });
  const handleUpdate = async (data) => {
    const token = JSON.parse(localStorage.getItem("token"))
    const res = await axios.put(`http://localhost:9000/api/update-todo/${_id}`, data, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    // console.log(res, "#########")

    if (res?.data?.success == true) {
      Swal.fire({
        title: 'success!',
        text: res?.data?.message,
        icon: "success"
      });
      reset()
      nav("/view")
    } else {
      Swal.fire({
        title: 'Login!',
        text: res?.data?.message,
        icon: "error!"
      })
    }
  }

  return (
    <>
    <Layout>
      <div className="container-fluid background pt-5 pb-5">
        <div className="row">
          <div className="col-sm-2"></div>
          <div className="col-sm-4 shadow">
            <img style={{width:"100%",height:"100%"}} src="https://img.freepik.com/premium-vector/illustration-vector-graphic-cartoon-character-system-update_516790-1703.jpg?w=2000" alt="" />
          </div>
          <div className="col-sm-4 p-5 rounded rounded-3 shadow" >
            <div className='text-center text-light' ><h1 >Update Todo form</h1></div>
            <form onSubmit={handleSubmit(handleUpdate)}>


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

export default Edit
