import express from "express";
import * as controller from "../controllers/employeeController.js";

const router = express.Router();

router.get("/", controller.getAllEmployees);
router.get("/:id", controller.getEmployee);
router.post("/", controller.createEmployee);
router.put("/:id", controller.updateEmployee);
router.delete("/:id", controller.deleteEmployee);

export default router;
