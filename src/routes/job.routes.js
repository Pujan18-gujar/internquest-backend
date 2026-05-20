const express = require("express");
const router = express.Router();
const { createJob, getAllJobs, getJobById, updateJob, deleteJob } = require("../controllers/job.controller");
const { protect, authorizeRoles } = require("../middleware/auth.middleware");

router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.post("/", protect, authorizeRoles("company", "admin"), createJob);
router.put("/:id", protect, authorizeRoles("company", "admin"), updateJob);
router.delete("/:id", protect, authorizeRoles("company", "admin"), deleteJob);

module.exports = router;