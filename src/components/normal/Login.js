import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import {set, useForm} from 'react-hook-form';
import {toast,ToastContainer}  from 'react-toastify';
import axios from 'axios';

export default function Login() {
  const nav=useNavigate();
 
  
  
  


  const {register, handleSubmit, formState: {errors}} = useForm();
  const myform = (d)=>{
    console.log(d);
      let found = false;
 axios.get("http://localhost:4000/Register")
    .then((respons)=>{
     const response=respons.data;
      response.forEach((item)=>{
        if(item.mail===d.Email && item.pass==d.pass){
          found = true;
          toast("login successful", {position: "top-left", type: "success"});
          setTimeout(() => {
            nav("/dashboard");
          }, 2000)}
    });
  if(!found){
    toast("Invalid Credentials", {position: "top-left", type: "error"});  
  }})
    .catch((error)=>{
      console.log(error);
    });
    

      }


    //    

    // toast("login successful", {position: "top-left", type: "success"});
    // setTimeout(() => {
    //   nav("/dashboard");
    // }, 2000);

// const dat=localStorage.getItem("name");

  return (
    <section className="login-form d-flex justify-content-center align-items-center vh-100">
      <form className=' col-lg-4 col-md-6 col-xm-10 mx-auto mt-5'onSubmit={handleSubmit(myform)}>
  <div className="form-group">
    <ToastContainer/>
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" className="form-control" {...register("Email", { required: true })} />
     {errors.Email && <span className='text-danger'>This field is required</span>}
    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
   <input type="password" className="form-control" {...register("pass",{required:true, minLength:8,maxLength:20})}/>
    {errors.pass?.type==="required" && <p className='text-danger'> password is required</p>}
    {errors.pass?.type==="minLength" && <p className='text-success'> Min 8 Character</p>}
    {errors.pass?.type==="maxLength" && <p className='text-danger'> Not More Than 20 Character</p>}
  </div>
  <div className="d-flex justify-content-between">
  <button type="submit" className="btn btn-primary mt-3 btn-block">Submit</button>
  <Link to="register" className="btn btn-success mt-3 text-light">Register</Link>
  </div>
</form>
      </section>
  )
}