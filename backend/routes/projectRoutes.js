const express = require("express");
const Project = require("../models/Project");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// =========================
// GET ALL USER PROJECTS
// =========================

router.get("/", protect, async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { user: req.user.id },
        { members: req.user.id },
      ],
    })
      .populate("user", "name email")
      .populate("members", "name email")
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =========================
// GET SINGLE PROJECT
// =========================

router.get("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      $or: [
        { user: req.user.id },
        { members: req.user.id },
      ],
    })
      .populate("user", "name email")
      .populate("members", "name email");

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.json(project);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// =========================
// CREATE PROJECT
// =========================

router.post("/", protect, async (req, res) => {
  try {
    const project = await Project.create({
      name: req.body.name,
      description: req.body.description,
      status: req.body.status,
      priority: req.body.priority,
      pinned: req.body.pinned,
      user: req.user.id,
    });

    const populatedProject = await Project.findById(project._id)
      .populate("user", "name email")
      .populate("members", "name email");

    res.status(201).json(populatedProject);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// =========================
// UPDATE PROJECT
// =========================

router.put("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate("user", "name email")
      .populate("members", "name email");

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.json(project);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// =========================
// DELETE PROJECT
// =========================

router.delete("/:id", protect, async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// =========================
// ADD MEMBER
// =========================

router.post("/:id/members", protect, async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Member email is required",
      });
    }

    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not the owner",
      });
    }

    const User = require("../models/User");

    const member = await User.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!member) {
      return res.status(404).json({
        message: "User with this email does not exist",
      });
    }

    if (member._id.toString() === req.user.id.toString()) {
      return res.status(400).json({
        message: "You are already the project owner",
      });
    }

    if (
      project.members.some(
        (id) => id.toString() === member._id.toString()
      )
    ) {
      return res.status(400).json({
        message: "User is already a member",
      });
    }

    project.members.push(member._id);

    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate("user", "name email")
      .populate("members", "name email");

    res.json({
      message: "Member added successfully",
      project: updatedProject,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// =========================
// REMOVE MEMBER
// =========================

router.delete("/:id/members/:memberId", protect, async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!project) {
      return res.status(404).json({
        message: "Project not found or you are not the owner",
      });
    }

    project.members = project.members.filter(
      (member) =>
        member.toString() !== req.params.memberId
    );

    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate("user", "name email")
      .populate("members", "name email");

    res.json({
      message: "Member removed successfully",
      project: updatedProject,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

module.exports = router;