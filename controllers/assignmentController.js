const Assignment = require("../models/assignmentModel");

// Create assignment
exports.createAssignment = async (req, res, next) => {
  try {
    const { title, course, description, due_date } = req.body;

    if (!title || !course || !description || !due_date) {
      return res.status(400).json({
        success: false,
        message: "Title, course, description, and due date are required."
      });
    }

    const assignment = await Assignment.create({
      title,
      course,
      description,
      due_date,
      created_by: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Assignment created successfully.",
      data: assignment
    });
  } catch (err) {
    next(err);
  }
};

// View assignments
exports.getAssignments = async (req, res, next) => {
  try {
    const assignments = await Assignment.findAll(
      req.user.id,
      req.user.role
    );

    res.status(200).json({
      success: true,
      data: assignments
    });
  } catch (err) {
    next(err);
  }
};

// Update assignment
exports.updateAssignment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const updated = await Assignment.update(
      id,
      req.body,
      req.user.id,
      req.user.role
    );

    if (updated === null) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found."
      });
    }

    if (updated === false) {
      return res.status(403).json({
        success: false,
        message: "You can only update assignments you created."
      });
    }

    res.status(200).json({
      success: true,
      message: "Assignment updated successfully.",
      data: updated
    });
  } catch (err) {
    next(err);
  }
};

// Delete assignment
exports.deleteAssignment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await Assignment.delete(
      id,
      req.user.id,
      req.user.role
    );

    if (deleted === null) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found."
      });
    }

    if (deleted === false) {
      return res.status(403).json({
        success: false,
        message: "You can only delete assignments you created."
      });
    }

    res.status(200).json({
      success: true,
      message: "Assignment deleted successfully."
    });
  } catch (err) {
    next(err);
  }
};