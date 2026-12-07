const db = require("../config/database");

// Create a new user
const create = async (userData) => {
    const [id] = await db("users").insert(userData);
    return findById(id);
};

// Find user by ID
const findById = async (id) => {
    return await db("users")
        .where({ id })
        .first();
};

// Find user by email
const findByEmail = async (email) => {
    return await db("users")
        .where({ email })
        .first();
};

// Find users by role
const findByRole = async (role) => {
    return await db("users")
        .where({ role })
        .select("id", "name", "email", "role");
};

// Update user
const update = async (id, userData) => {
    await db("users")
        .where({ id })
        .update(userData);

    return findById(id);
};

// Delete user
const remove = async (id) => {
    return await db("users")
        .where({ id })
        .del();
};

module.exports = {
    create,
    findById,
    findByEmail,
    findByRole,
    update,
    delete: remove
};