import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";

export default function EmployeeView() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    API.get(`/employees/${id}`)
      .then((res) => setEmployee(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!employee) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-50">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid px-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            {/* Header */}
            <div
              className="card-header text-white"
              style={{ background: "linear-gradient(90deg,#0d6efd,#6610f2)" }}
            >
              <h4 className="mb-0">
                <i className="bi bi-person-badge me-2"></i> Employee Details
              </h4>
            </div>

          
            <div className="card-body p-4">
              <div className="d-flex align-items-center mb-4">
                <img
                  src={
                    employee.avatar_url ||
                    `https://i.pravatar.cc/150?u=${employee.id}`
                  }
                  alt="employee"
                  className="rounded-circle border shadow-sm me-4"
                  style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />
                <div>
                  <h5 className="mb-1">{employee.name}</h5>
                  <span className="text-muted">{employee.designation}</span>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <p>
                    <strong>ID:</strong> {employee.employee_code}
                  </p>
                  <p>
                    <strong>Department:</strong> {employee.department}
                  </p>
                  <p>
                    <strong>Project:</strong> {employee.project}
                  </p>
                </div>
                <div className="col-md-6">
                  <p>
                    <strong>Type:</strong>{" "}
                    <span className="badge bg-info text-dark">
                      {employee.type}
                    </span>
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        employee.status === "Active"
                          ? "bg-success"
                          : employee.status === "On Leave"
                          ? "bg-warning text-dark"
                          : "bg-danger"
                      }`}
                    >
                      {employee.status}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="card-footer d-flex justify-content-end gap-2">
              <Link
                to={`/edit/${employee.id}`}
                className="btn btn-outline-primary"
              >
                <i className="bi bi-pencil-square me-1"></i> Edit
              </Link>
              <Link to="/" className="btn btn-secondary">
                <i className="bi bi-arrow-left me-1"></i> Back
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
