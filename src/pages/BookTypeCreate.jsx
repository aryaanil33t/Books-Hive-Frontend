import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function BookTypeCreate() {

  let baseUrl = 'http://127.0.0.1:8000'
  let redirect = useNavigate()

  let token = localStorage.getItem('accessToken')
  let headers = {
    'Authorization': `Bearer ${token}`
  }

  async function handleSubmit(event) {
    event.preventDefault()

    let typeData = new FormData(event.target)

    let response = await axios.post(`${baseUrl}/book-types/`,typeData,{ headers })

    if (response.status === 200 ) {
      
      redirect('/book-types/')

    }
    
    else {
      console.log('Error creating BookType')
    }
  }

  return (
    <>
    
      <div className="container mt-5">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h4 className="mb-0">Add BookType</h4>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit}>

              <div className="mb-3">
                <label className="form-label">Book Type</label>
                <input
                  type="text"
                  name="name"
                  maxLength="50"
                  className="form-control"
                  required
                />
              </div>

              <button type="submit" className="btn btn-success w-100">
                Submit
              </button>

            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default BookTypeCreate