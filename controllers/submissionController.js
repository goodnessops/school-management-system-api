const Submission = require("../models/submissionModel");
const database = require("../config/database");

// Students submit assignments
exports.submitAssignment = async (req, res, next) => {
  try {
    const { assignment_id, content } = req.body;

    if (!assignment_id || !content || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Assignment ID and submission content are required."
      });
    }

    const assignment = await database("assignments")
      .where({ id: assignment_id })
      .first();

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found."
      });
    }

    const submission = await Submission.create({
      assignment_id,
      student_id: req.user.id,
      content
    });

    res.status(201).json({
      success: true,
      message: "Assignment submitted successfully.",
      data: submission
    });
  } catch (err) {
    next(err);
  }
};

// Students view their own submissions
exports.getStudentSubmissions = async (req, res, next) => {
  try {
    const submissions = await Submission.findByStudent(req.user.id);

    res.status(200).json({
      success: true,
      data: submissions
    });
  } catch (err) {
    next(err);
  }
};

// Teachers and Admins view assignment submissions
exports.getAssignmentSubmissions = async (req, res, next) => {
  try {
    const { assignmentId } = req.params;

    const assignment = await database("assignments")
      .where({ id: assignmentId })
      .first();

    if (!assignment) {
      return res.status(404).json({
        success: false,
        message: "Assignment not found."
      });
    }

    if (
      req.user.role === "teacher" &&
      assignment.created_by !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only view submissions for your own assignments."
      });
    }

    const submissions = await Submission.findByAssignment(assignmentId);

    res.status(200).json({
      success: true,
      data: submissions
    });
  } catch (err) {
    next(err);
  }
};

// Teachers and Admins grade submissions
exports.gradeSubmission = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { grade } = req.body;

    if (grade === undefined || grade === null || String(grade).trim() === "") {
      return res.status(400).json({
        success: false,
        message: "A grade is required."
      });
    }

    const submission = await Submission.findById(id);

    if (!submission) {
      return res.status(404).json({
        success: false,
        message: "Submission not found."
      });
    }

    const assignment = await database("assignments")
      .where({ id: submission.assignment_id })
      .first();

    if (
      req.user.role === "teacher" &&
      assignment.created_by !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only grade submissions for your own assignments."
      });
    }

    const updated = await Submission.updateGrade(id, grade);

    res.status(200).json({
      success: true,
      message: "Submission graded successfully.",
      data: updated
    });
  } catch (err) {
    next(err);
  }
};