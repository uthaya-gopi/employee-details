import React, { useEffect, useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  async function load() {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
      alert(" Failed to load employees");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this employee?")) return;
    await API.delete(`/employees/${id}`);
    load();
  }

  return (
    <div className="container-fluid px-4">
      <div className="row">
        <div className="col-12">
          <div className="card shadow-lg border-0 w-100">
            {/* Card Header */}
            <div
              className="card-header text-white"
              style={{
                background: "linear-gradient(90deg, #0d6efd, #6610f2)",
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <h3 className="mb-0">
                  <i className="bi bi-people-fill me-2"></i> Employee Directory
                </h3>
                <small>{employees.length} employees</small>
              </div>
            </div>


            <div className="card-body p-4">
              <div className="table-responsive">
                <table className="table table-hover align-middle table-bordered w-100">
                  <thead className="table-primary">
                    <tr>
                      <th style={{ width: "20%" }}>Employee</th>
                      <th>ID</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Project</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th className="text-center" style={{ width: "200px" }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.length === 0 && (
                      <tr>
                        <td colSpan="8" className="text-center text-muted py-4">
                          No records found
                        </td>
                      </tr>
                    )}

                    {employees.map((e) => (
                      <tr key={e.id}>
                     
                     
                        <td>
                          <div className="d-flex align-items-center">
                            <img
                              src={e.avatar_url || `https://i.pravatar.cc/60?u=${e.id}`}
                              alt=""
                              className="rounded-circle me-3 border"
                              style={{
                                width: "50px",
                                height: "50px",
                                objectFit: "cover",
                              }}
                            />
                            <div>
                              <div className="fw-bold">{e.name}</div>
                              <small className="text-muted">{e.designation}</small>
                            </div>
                          </div>
                        </td>

                        <td>{e.employee_code}</td>
                        <td>{e.department}</td>
                        <td>{e.designation}</td>
                        <td>{e.project}</td>

                   
                   
                        <td>
                          <span className="badge rounded-pill bg-info text-dark px-3 py-2">
                            {e.type}
                          </span>
                        </td>

                  
                  

                        <td>
                          <span
                            className={`badge rounded-pill px-3 py-2 ${
                              e.status === "Active"
                                ? "bg-success"
                                : e.status === "On Leave"
                                ? "bg-warning text-dark"
                                : "bg-danger"
                            }`}
                          >
                            {e.status}
                          </span>
                        </td>

                       
                       
                        <td className="text-center">
                          <div className="btn-group" role="group">
                            <button
                              className="btn btn-sm btn-outline-primary d-flex align-items-center"
                              onClick={() => navigate(`/view/${e.id}`)}
                            >
                              <i className="bi bi-eye me-1"></i> View
                            </button>
                            <button
                              className="btn btn-sm btn-outline-secondary d-flex align-items-center"
                              onClick={() => navigate(`/edit/${e.id}`)}
                            >
                              <i className="bi bi-pencil-square me-1"></i> Edit
                            </button>
                            <button
                              className="btn btn-sm btn-outline-danger d-flex align-items-center"
                              onClick={() => handleDelete(e.id)}
                            >
                              <i className="bi bi-trash me-1"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
