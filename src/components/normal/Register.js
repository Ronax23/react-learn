import React from 'react'
import {useForm} from 'react-hook-form';

export default function Register() {

  const {register,handleSubmit, formState:{errors}}=useForm();
  const registerform = (er)=>{
    console.log(er);
    alert("Registered Successfully");
}
const [gender,updateGender]=React.useState("female");

  const GenderChange=(e)=>{
    updateGender(e.target.value);
  }
  return (
    


    <div className='register-form  d-flex justify-content-center align-items-center vh-100'>  
    <form className="col-6 mx-auto mt-5" onSubmit={handleSubmit(registerform)}>

              <div className="row ">
                <div className="col-md-6 mb-4">

                  <div data-mdb-input-init className="form-outline">
                    <input type="text" id="firstName" className="form-control form-control-lg" {...register("Name", { required: true })} />
                    <label className="form-label" for="firstName">First Name</label>
                    {errors.Name && <span className='text-danger'>This field is required</span>}
                  </div>

                </div>
                <div className="col-md-6 mb-4">

                  <div data-mdb-input-init className="form-outline">
                    <input type="text" id="lastName" className="form-control form-control-lg" {...register("Lname",{required: true})} />
                    <label className="form-label" for="lastName">Last Name</label>
                    {errors.Lname && <span className='text-danger'>This field is required</span>}
                  </div>

                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-4 d-flex align-items-center">

                  <div data-mdb-input-init className="form-outline datepicker w-100">
                    <input type="date" className="form-control form-control-lg" id="birthdayDate" />
                    <label for="birthdayDate" className="form-label">Birthday</label>
                  </div>

                </div>
                <div className="col-md-6 mb-4">

                  <h6 className="mb-2 pb-1">Gender: </h6>

                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="inlineRadioOptions" id="femaleGender"
                      value="female" checked={gender==="female"} 
                      onChange={GenderChange} />
                    <label className="form-check-label" for="femaleGender">Female</label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="inlineRadioOptions" id="maleGender"
                      value="male"
                      checked={gender==="male"} 
                      onChange={GenderChange} />
                    <label className="form-check-label" for="maleGender">Male</label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="inlineRadioOptions" id="otherGender"
                      value="other"
                      checked={gender==="other"} 
                      onChange={GenderChange} />
                    <label className="form-check-label" for="otherGender">Other</label>
                  </div>

                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-4 pb-2">

                  <div data-mdb-input-init className="form-outline">
                    <input type="email" id="emailAddress" className="form-control form-control-lg" {...register("mail",{required:true})} />
                    <label className="form-label" for="emailAddress">Email</label>
                  {errors.mail && <span className='text-danger'>Enter Mobile Number</span>}
                  </div>

                </div>
                <div className="col-md-6 mb-4 pb-2">

                  <div data-mdb-input-init className="form-outline">
                    <input type="tel" id="phoneNumber" className="form-control form-control-lg" {...register("Call",{required:true})} />
                    <label className="form-label" for="phoneNumber">Phone Number</label>
                    {errors.Call && <span className='text-danger'>Enter Mobile Number</span>}
                  </div>

                </div>
              </div>

              <div className="row">
                <div className="col-12">

                  <select className="select form-control-lg">
                    <option value="1" disabled>Choose option</option>
                    <option value="2">Subject 1</option>
                    <option value="3">Subject 2</option>
                    <option value="4">Subject 3</option>
                  </select>
                  <label className="form-label select-label">Choose option</label>

                </div>
              </div>

              <div className="mt-4 pt-2">
                <input data-mdb-ripple-init className="btn btn-primary btn-lg" type="submit" value="Submit" />
              </div>

            </form></div>
  )
}
