import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Dashboard/Layout";
const SearchData = () => {
  // ===== pagination =====
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  // ===== data =====
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // ===== API Call =====
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:9000/api/userData", {
        params: {
          page: page,
          limit: limit,
          name: search,
        },
      });

      setUsers(res.data.data.result);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  return (
    <Layout>
    <div style={{ padding: "20px" }}>
      <h2>User Data</h2>

     
      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        style={{ padding: "8px", marginBottom: "10px" }}
      />

      
      <table className="table" border="1" cellPadding="10" width="100%">
        <thead className="table table-info" >
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((u, i) => (
              <tr key={i}>
                <td>{u._id}</td>
                <td>{u.name}</td>
                <td>{u.status}</td>
                
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* 🔄 Pagination */}
      <div style={{ marginTop: "10px" }}>
        <button className="btn btn-warning" onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page: {page}</span>

        <button className="btn btn-success" onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
    </Layout>
  );
};

export default SearchData;