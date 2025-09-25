import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeView from "./components/EmployeeView";
import EmployeeEdit from "./components/EmployeeEdit";

function App() {
  return (
    <BrowserRouter>
      <div className="container-fluid">
        <div className="row flex-nowrap">
       
          <aside
            className="col-auto col-md-3 col-xl-2 px-sm-2 px-0 text-white min-vh-100 shadow"
            style={{
              background: "linear-gradient(180deg, #004aad 0%, #001a33 100%)",
            }}
          >
            <div className="d-flex flex-column align-items-center align-items-sm-start px-3 pt-3">
              <h3 className="fs-4 fw-bold mb-4">🚀 RS-TECH</h3>

              <ul className="nav nav-pills flex-column mb-sm-auto mb-0 align-items-center align-items-sm-start w-100">
                <li className="nav-item w-100">
                  <Link
                    to="/"
                    className="nav-link text-white px-3 d-flex align-items-center"
                    style={{
                      borderRadius: "8px",
                      transition: "0.3s",
                    }}
                  >
                    <i className="bi bi-speedometer2 me-2"></i> Dashboard
                  </Link>
                </li>
                <li className="nav-item w-100">
                  <Link
                    to="/"
                    className="nav-link text-white px-3 d-flex align-items-center"
                    style={{
                      borderRadius: "8px",
                      transition: "0.3s",
                    }}
                  >
                    <i className="bi bi-people me-2"></i> Employee
                  </Link>
                </li>
              </ul>
            </div>
          </aside>

        
          <main className="col py-4" style={{ backgroundColor: "#f9f9f9" }}>
           
            <header
              className="d-flex justify-content-between align-items-center mb-4 p-3 shadow-sm"
              style={{
                background: "#fff",
                borderRadius: "12px",
              }}
            >
              <div>
                <h2 className="h4 mb-0 fw-bold">Employee Management</h2>
                <small className="text-muted">Dashboard / Employee</small>
              </div>
              <Link
                className="btn d-flex align-items-center"
                to="/add"
                style={{
                  background: "linear-gradient(90deg, #0062ff, #4a00e0)",
                  border: "none",
                  borderRadius: "8px",
                  padding: "8px 16px",
                  fontWeight: "500",
                  color: "#fff",
                  transition: "0.3s",
                }}
              >
                <i className="bi bi-person-plus me-2"></i> Add New Employee
              </Link>
            </header>

          
            <section
              className="p-4 shadow-sm"
              style={{ background: "#fff", borderRadius: "12px" }}
            >
              <Routes>
                <Route path="/" element={<EmployeeList />} />
                <Route path="/add" element={<EmployeeForm />} />
                <Route path="/edit/:id" element={<EmployeeEdit />} />
                <Route path="/view/:id" element={<EmployeeView />} />
              </Routes>
            </section>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
