import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function AuthorList() {
  let [authors, setAuthors] = useState();

  useEffect(()=>{
    getAllAuthors()
  },[])

  let baseurl = "http://127.0.0.1:8000";

  async function getAllAuthors() {
    let url = `${baseurl}/authors/`;

    let response = await axios.get(url);

    if (response.status === 200) {
      
      setAuthors(response.data);
    } else {
      console.log("error in fetching books");
    }
  }
  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4">Authors</h1>
        <div className="d-flex justify-content-end">
          <Link to={'/authors-create/'} className="btn btn-primary my-2">Add Author</Link>
          </div>
<div className="table-responsive">
  <table className="table table-bordered table-hover text-center">
    <thead className="table-primary">
      <tr>
        <th>Sl no</th>
        <th>Authors</th>
        <th>Dob</th>
      </tr>
    </thead>
    <tbody>
      {authors?.map((author, index) => (
        <tr key={author.d}>
          <td>{index + 1}</td>
          <td>{author.name}</td>
          <td>{author.dob}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
      </div>
    </>
  );
}



export default AuthorList