const express = require("express");
const multer = require("multer");
const path = require("path");
const auth = require("../middleware/authMiddleware");
const {
  createEmployee,
  listEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee
} = require("../controllers/employeeController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${file.fieldname}${ext}`);
  }
});
const upload = multer({ storage });

router.get("/", auth, listEmployees);
router.get("/:id", auth, getEmployeeById);
router.post("/", auth, upload.single("profileImage"), createEmployee);
router.put("/:id", auth, upload.single("profileImage"), updateEmployee);
router.delete("/:id", auth, deleteEmployee);

module.exports = router;