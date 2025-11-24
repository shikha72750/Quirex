import React from 'react'
import { FaUser } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { IoMdCall } from "react-icons/io";
import { MdSubject } from "react-icons/md";
import NavBar from '../landingComponents/NavBar';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { MdMessage } from "react-icons/md";
import * as yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';



const schemaContactUs = yup
  .object()
  .shape({
    name: yup.string().required().min(1).max(30),
    email: yup.string().required().email(),
    contact: yup.string().required().min(10).max(10),
    subject: yup.string().required().min(5),
    message: yup.string().required().min(10),
  })
const UserContact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schemaContactUs),
  });
  const contactus = async (data) => {
    const formData = new FormData();
    formData.append('name', data?.name);
    formData.append('email', data?.email);
    formData.append('contact', data?.contact);
    formData.append('subject', data?.subject);
    formData.append('message', data?.message);
    const response = await axios.post('http://localhost:9000/api/user-contact', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    if (response?.data?.code == 200) {
      Swal.fire({
        title: "Contact",
        text: response?.data?.message,
        icon: "success"
      })
    } else {
      Swal.fire({
        title: "Contact",
        text: response?.data?.message,
        icon: "error"
      })
    }
  }

  return (
    <>
      <NavBar />
      <div className="container my-5">
        <h2 className="text-center">Contact US</h2>
        <div className="row justify-content-center">
          <div className="col-md-10 col-lg-8">
            <div className="form-box">
              <form onSubmit={handleSubmit((d) => contactus(d))}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label">Your Name</label>
                    <div className="input-group">
                      <span className="input-group-text"><FaUser /></span>
                      <input  {...register('name') }type="text" className="form-control" placeholder="Enter your name" />
                    </div>
                    {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Your Email</label>
                    <div className="input-group">
                      <span className="input-group-text"><FaEnvelope /></span>
                      <input  {...register('email') } type="email" className="form-control" placeholder="Enter your email" />
                    </div>
                    {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Phone Number</label>
                    <div className="input-group">
                      <span className="input-group-text"><IoMdCall /></span>
                      <input  {...register('contact') } type="tel" className="form-control" placeholder="Enter phone number" />
                    </div>
                    {errors?.contact && <p className='text-danger'>{errors?.contact?.message}</p>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Subject</label>
                    <div className="input-group">
                      <span className="input-group-text"><MdSubject /></span>
                      <input  {...register('subject') } type="text" className="form-control" placeholder="Subject" />
                    </div>
                     {errors?.subject && <p className='text-danger'>{errors?.subject?.message}</p>}
                  </div>

                  <div className="col-md-12">
                    <label className="form-label">Message</label>
                    <div className="input-group">
                      <span className="input-group-text"><MdMessage /></span>
                      <textarea  {...register('message') }  className="form-control" placeholder="Your Message"/>
                    </div>
                     {errors?.message && <p className='text-danger'>{errors?.message?.message}</p>}
                  </div>


                  <div className="text-center mt-4">
                    <button type="submit" className="  px-5 btn btn-login">Contact us</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default UserContact