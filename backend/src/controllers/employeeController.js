const Employee = require("../models/Employee");

// create
async function createEmployee(req, res) {
  try {
    const { firstName, lastName, email, department, position } = req.body;

    if (!firstName || !lastName || !email || !department || !position) {
      return res.status(400).json({ message: "All fields must be completed" });
    }

    const employeeData = {
      firstName,
      lastName,
      email,
      department,
      position
    };

    if (req.file) {
      employeeData.profileImagePath = `/uploads/${req.file.filename}`;
    }

    const created = await Employee.create(employeeData);
    res.status(201).json(created);
  } catch (err) {
    console.error("Create employee error:", err);
    res.status(500).json({ message: "Error occurred while creating the employee" });
  }
}

async function listEmployees(req, res) {
  try {
    const { department, position } = req.query;
    const filter = {};

    if (department) filter.department = new RegExp(department, "i");
    if (position) filter.position = new RegExp(position, "i");

    const employees = await Employee.find(filter).sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    console.error("List employees error:", err);
    res.status(500).json({ message: "Error occurred while fetching employees" });
  }
}

async function getEmployeeById(req, res) {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "No employee found" });
    res.json(emp);
  } catch (err) {
    console.error("Get employee error:", err);
    res.status(500).json({ message: "Error occurred while fetching employee" });
  }
}

async function updateEmployee(req, res) {
  try {
    const { firstName, lastName, email, department, position } = req.body;

    const update = { firstName, lastName, email, department, position };

    if (req.file) {
      update.profileImagePath = `/uploads/${req.file.filename}`;
    }

    const updated = await Employee.findByIdAndUpdate(req.params.id, update, {
      new: true
    });

    if (!updated) {
      return res.status(404).json({ message: "No employee found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Update employee error:", err);
    res.status(500).json({ message: "Error occurred while updating employee" });
  }
}

async function deleteEmployee(req, res) {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "No employee found" });
    }
    res.json({ message: "Employee removed" });
  } catch (err) {
    console.error("Delete employee error:", err);
    res.status(500).json({ message: "Error occurred while deleting employee" });
  }
}

module.exports = {
  createEmployee,
  listEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
};