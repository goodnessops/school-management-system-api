const database = require("../config/database");

class Assignment {
  // Create assignment
  static async create(data) {
    const [id] = await database("assignments").insert(data);
    return this.findById(id);
  }

  // Get assignments based on user role
  static async findAll(userId, role) {
    const query = database("assignments")
      .leftJoin("users", "assignments.created_by", "=", "users.id")
      .select(
        "assignments.*",
        "users.name as created_by_teacher"
      );

    // Teachers can only view assignments they created
    if (role === "teacher") {
      query.where("assignments.created_by", userId);
    }

    return query;
  }

  // Find assignment by ID
  static async findById(id) {
    return database("assignments")
      .where({ id })
      .first();
  }

  // Update assignment
  static async update(id, updates, userId, role) {
    const assignment = await this.findById(id);

    if (!assignment) return null;

    if (role !== "admin" && assignment.created_by !== userId) {
      return false;
    }

    delete updates.id;
    delete updates.created_by;
    delete updates.created_at;

    await database("assignments")
      .where({ id })
      .update(updates);

    return this.findById(id);
  }

  // Delete assignment
  static async delete(id, userId, role) {
    const assignment = await this.findById(id);

    if (!assignment) return null;

    if (role !== "admin" && assignment.created_by !== userId) {
      return false;
    }

    return database("assignments")
      .where({ id })
      .del();
  }
}

module.exports = Assignment;