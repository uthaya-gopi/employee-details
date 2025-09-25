import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bodyParser from "body-parser";


import employeesRoutes from "./routes/employees.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use("/api/employees", employeesRoutes);





const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "9360337676Mysql", 
  database: "employee_db"
});

db.connect((err) => {
  if (err) {
    console.error(" MySQL Connection Failed:", err);
  } else {
    console.log(" Connected to MySQL");
  }
});





app.listen(5000, () => {
  console.log(" Server running on http://localhost:5000");
});
