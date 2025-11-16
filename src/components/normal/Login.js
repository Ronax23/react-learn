import React from 'react'
import { Link } from 'react-router-dom';
import {useForm} from 'react-hook-form';

export default function Login() {

  const {register, handleSubmit, formState: {errors}} = useForm();
  const myform = (d)=>{
    console.log(d);
}


  return (
    <section className="login-form d-flex justify-content-center align-items-center vh-100">
      <form className=' col-lg-4 col-md-6 col-xm-10 mx-auto mt-5'onSubmit={handleSubmit(myform)}>
  <div className="form-group">
    <label for="exampleInputEmail1">Email address</label>
    <input type="email" className="form-control" {...register("Email", { required: true })} />
     {errors.Email && <span className='text-danger'>This field is required</span>}
    <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
  </div>
  <div className="form-group">
    <label for="exampleInputPassword1">Password</label>
   <input type="password" className="form-control" {...register("pass",{required:true})}/>
    {errors.pass && <p className='text-danger'> password is required</p>}
  </div>
  <div className="d-flex justify-content-between">
  <button type="submit" className="btn btn-primary mt-3 btn-block">Submit</button>
  <Link to="register" className="btn btn-success mt-3 text-light">Register</Link>
  </div>
</form>
      </section>
  )
}
