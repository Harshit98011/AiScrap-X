import React from 'react'
import AuthLeft from '../components/AuthLeft'
import LoginForm from '../components/LoginForm'


export default function Login() {





  return (
    <div className='container-fluid'>
      <div className="row vh-100">
        <div className='col-5'>
          <AuthLeft/>
        </div>
        <div className='col-7 d-flex justify-content-center align-items-center'>
          <LoginForm/>
        </div>
      </div>

    </div>
  )
}
