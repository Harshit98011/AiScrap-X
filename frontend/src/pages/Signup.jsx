import React from "react";
import AuthLeft from "../components/AuthLeft";
import SignupForm from '../components/SignupFrom'

function Signup() {
  return (

<div className="container-fluid">

<div className="row vh-100">

<div className="col-lg-5">

<AuthLeft/>

</div>

<div className="col-lg-7 d-flex justify-content-center align-items-center">

<SignupForm/>

</div>

</div>

</div>

  );
}

export default Signup;