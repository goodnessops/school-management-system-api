const database = require("../config/database");

class Submission {
  // Create a submission
  static async create(data) {
    const [id] = await database("submissions").insert(data);
    return database("submissions").where({ id }).first();
  }

  // Find submissions belonging to a student
  static async findByStudent(studentId) {
    return database("submissions")
      .where({ student_id: studentId })
      .join("assignments", "submissions.assignment_id", "assignments.id")
      .select(
        "submissions.*",
        "assignments.title as assignment_title",
        "assignments.course"
      );
  }

  // Find submissions for a particular assignment
  static async findByAssignment(assignmentId) {
    return database("submissions")
      .where({ assignment_id: assignmentId })
      .join("users", "submissions.student_id", "users.id")
      .select(
        "submissions.*",
        "users.name as student_name",
        "users.email as student_email"
      );
  }

  // Find one submission
  static async findById(id) {
    return database("submissions").where({ id }).first();
  }

  // Update a submission's grade
  static async updateGrade(id, grade) {
    await database("submissions")
      .where({ id })
      .update({ grade });

    return this.findById(id);
  }

  // Delete a submission
  static async delete(id) {
    return database("submissions").where({ id }).del();
  }
}

module.exports = Submission;