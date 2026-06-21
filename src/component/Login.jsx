import React from 'react'
import { useParams, useSearchParams } from 'react-router'

const Login = () => {
    const {'*': star} = useParams();
    const hostname = window.location.hostname;
    const pathname = window.location.pathname;
    const protocol = window.location.protocol;
  return (
    <div>
        <div className='mb-8'>
          <h1>HostName: {hostname}</h1>
          <h1>PathName: {pathname}</h1>
          <h1>ProtoCol: {protocol}</h1>
        </div>
        {
            star? <p>Login {star}</p> : <p>Login page</p>
        }
    </div>
  )
}

export default Login