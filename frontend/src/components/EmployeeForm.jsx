import React, { useState } from "react";
import API from "../api";

const EmployeeForm = () => {
  const [name, setName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [department, setDepartment] = useState("");
  const [designation, setDesignation] = useState("");
  const [project, setProject] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/employees", {
        name,
        employee_code: employeeId, 
        department,
        designation,
        project,
        type,
        status,
        avatar_url: avatarUrl,
      });
      alert("Saved successfully");
      setName("");
      setEmployeeId("");
      setDepartment("");
      setDesignation("");
      setProject("");
      setType("");
      setStatus("");
      setAvatarUrl("");
    } catch (error) {
      console.error(error);
      alert(" Failed to save");
    }
  };

  return (
    <div className="card shadow-sm p-4">
      <h3 className="mb-4 text-primary">
        <i className="bi bi-person-plus me-2"></i> Add New Employee
      </h3>

      <form onSubmit={handleSubmit} className="row g-3">
        
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

      
        <div className="col-md-6">
          <label className="form-label">Employee ID</label>
          <input
            type="text"
            className="form-control"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            required
          />
        </div>

      
        <div className="col-md-6">
          <label className="form-label">Department</label>
          <input
            type="text"
            className="form-control"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        
        <div className="col-md-6">
          <label className="form-label">Designation</label>
          <input
            type="text"
            className="form-control"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
          />
        </div>

       
        <div className="col-md-6">
          <label className="form-label">Project</label>
          <input
            type="text"
            className="form-control"
            value={project}
            onChange={(e) => setProject(e.target.value)}
          />
        </div>



        <div className="col-md-6">
          <label className="form-label">Type</label>
          <select
            className="form-select"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">-- Select Type --</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Intern">Intern</option>
          </select>
        </div>

        
        
        <div className="col-md-6">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">-- Select Status --</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>



        <div className="col-md-6">
          <label className="form-label">Avatar URL</label>
          <input
            type="text"
            className="form-control"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
          />
        </div>



        <div className="col-12 text-end">
          <button type="submit" className="btn btn-success">
            <i className="bi bi-check-circle me-2"></i> Confirm
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
