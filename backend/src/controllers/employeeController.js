import db from "../db.js";

export async function getAllEmployees(req, res) {
  try {
    const [rows] = await db.query("SELECT * FROM employees ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot fetch employees" });
  }
}

export async function getEmployee(req, res) {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM employees WHERE id = ?", [id]);
    if (!rows.length) return res.status(404).json({ message: "Employee not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot fetch employee" });
  }
}

export async function createEmployee(req, res) {
  try {
    const {
      name, employee_code, department, designation, project, type, status, avatar_url
    } = req.body;

    const [result] = await db.query(
      `INSERT INTO employees (name, employee_code, department, designation, project, type, status, avatar_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, employee_code, department, designation, project, type, status, avatar_url]
    );

    const [rows] = await db.query("SELECT * FROM employees WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot create employee" });
  }
}

export async function updateEmployee(req, res) {
  try {
    const { id } = req.params;
    const {
      name, employee_code, department, designation, project, type, status, avatar_url
    } = req.body;

    await db.query(
      `UPDATE employees 
       SET name=?, employee_code=?, department=?, designation=?, project=?, type=?, status=?, avatar_url=? 
       WHERE id=?`,
      [name, employee_code, department, designation, project, type, status, avatar_url, id]
    );

    const [rows] = await db.query("SELECT * FROM employees WHERE id=?", [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot update employee" });
  }
}

export async function deleteEmployee(req, res) {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM employees WHERE id = ?", [id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Cannot delete employee" });
  }
}
