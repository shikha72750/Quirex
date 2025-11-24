import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import NavBar from './components/landingComponents/NavBar';

import { Link } from 'react-router-dom';
import { FaExclamationTriangle } from 'react-icons/fa';
const Notfound = () => {
    const navigate = useNavigate();
    useEffect(()=>{
     // navigate('/login');
    },[])
  return (
    <>
    <NavBar/>
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light text-center">
      <div>
        <h1 className="display-1 text-danger"><FaExclamationTriangle /> 404</h1>
        <h2 className="mb-4">Oops! Page Not Found</h2>
        <p className="mb-4">The page you’re looking for doesn’t exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    </div>
    </>
  )
}

export default Notfound
