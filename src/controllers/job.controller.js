const Job = require("../models/Job");

// Create Job (company only)
const createJob = async (req, res) => {
  const { title, description, skillsRequired, deadline, stipend, location } = req.body;
  try {
    const job = await Job.create({
      company: req.user._id,
      companyName: req.user.companyName || req.user.name,
      title, description, skillsRequired, deadline, stipend, location,
    });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Jobs (public)
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "open" }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Single Job
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Job (company only)
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.company.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Job (company only)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.company.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Not authorized" });
    await job.deleteOne();
    res.json({ message: "Job deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createJob, getAllJobs, getJobById, updateJob, deleteJob };