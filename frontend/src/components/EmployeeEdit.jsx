import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api";

export default function EmployeeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    employee_code: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
    avatar_url: "",
  });

  useEffect(() => {
    API.get(`/employees/${id}`)
      .then((res) => setForm(res.data))
      .catch((err) => {
        console.error(" Error fetching employee:", err);
        alert("Failed to load employee");
      });
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await API.put(`/employees/${id}`, form);
      alert(" Updated successfully!");
      navigate("/");
    } catch (err) {
      console.error(" Error updating employee:", err);
      alert("Failed to update employee");
    }
  }

  return (
    <div className="container-fluid px-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0">
            {/* Header side */}
            <div
              className="card-header text-white"
              style={{ background: "linear-gradient(90deg,#20c997,#0d6efd)" }}
            >
              <h4 className="mb-0">
                <i className="bi bi-pencil-square me-2"></i> Edit Employee
              </h4>
            </div>

            {/* Form side */}
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Employee ID</label>
                    <input
                      type="text"
                      name="employee_code"
                      value={form.employee_code}
                      onChange={handleChange}
                      className="form-control"
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      name="department"
                      value={form.department}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Designation</label>
                    <input
                      type="text"
                      name="designation"
                      value={form.designation}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Project</label>
                    <input
                      type="text"
                      name="project"
                      value={form.project}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Type</label>
                    <input
                      type="text"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Status</label>
                    <input
                      type="text"
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Avatar URL</label>
                    <input
                      type="text"
                      name="avatar_url"
                      value={form.avatar_url}
                      onChange={handleChange}
                      className="form-control"
                    />
                  </div>
                </div>

                {/* Footer side */}
                <div className="d-flex justify-content-end gap-2 mt-4">
                  <button type="submit" className="btn btn-success">
                    <i className="bi bi-save me-1"></i> Save
                  </button>
                  <Link to="/" className="btn btn-secondary">
                    <i className="bi bi-x-circle me-1"></i> Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
