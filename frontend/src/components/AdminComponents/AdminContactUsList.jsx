import React, { useEffect, useState } from 'react'
import NavBar from '../landingComponents/NavBar'
import axios from 'axios';
import Swal from 'sweetalert2';
const AdminContactUsList = () => {
  const [data, setData] = useState([])
  useEffect(() => {
    fetchData();
  }, [])
  const fetchData = async () => {
    const response = await axios.get('http://localhost:9000/api/admin-contact-list');
    if (response?.data?.code == 200) {
      setData(response?.data?.data)
    }
  } 

  

  return (
    <div>
      <NavBar />
      <div className="row">
        <div className="col-sm-1"></div>
        <div className="col-sm-10">
          <h1 className='text-center text-danger'>AdminContactUsList</h1>
          <table className='table'>
            <thead className='table table-dark'>
              <tr>
                <th>Sr.No.</th>
                <th>Name </th>
                <th> Email </th>
                <th> Contact </th>
                <th> Subject  </th> 
                <th> Message </th>
                 
              </tr>
            </thead>
            <tbody>
              {
                data?.map((item,index) => { 
                  
                  return (<>
                    <tr>
                      <td>{index+1}</td>
                      <td>{item?.name} </td>
                      <td> {item?.email} </td>
                      <td> {item?.contact}</td>
                      <td>{item?.subject}</td> 
                      <td>{item?.message}</td> 
                     
                     </tr>
                  </>)
                })
              }
              
            </tbody>
          </table>
          {data?.length==0 && <p className='text-center'>No Record Found!</p>}
        </div>
        <div className="col-sm-1"></div>
      </div>
    </div>
  )
}

export default AdminContactUsList
