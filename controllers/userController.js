const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// Public: Create Initial Admin
const createAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin"
    });

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      data: newAdmin
    });
  } catch (error) {
    next(error);
  }
};

// Public: Login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials."
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials."
      });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET || "defaultsecret",
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      token,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Create Teacher
const createTeacher = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newTeacher = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "teacher"
    });

    res.status(201).json({
      success: true,
      data: newTeacher
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get All Teachers
const getTeachers = async (req, res, next) => {
  try {
    const teachers = await User.findByRole("teacher");
    res.status(200).json({
      success: true,
      data: teachers
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete Teacher
const deleteTeacher = async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.delete(id);
    res.status(200).json({
      success: true,
      message: "Teacher deleted successfully."
    });
  } catch (error) {
    next(error);
  }
};

// Teacher: Create Student
const createStudent = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "student"
    });

    res.status(201).json({
      success: true,
      data: newStudent
    });
  } catch (error) {
    next(error);
  }
};

// Teacher: Get All Students
const getStudents = async (req, res, next) => {
  try {
    const students = await User.findByRole("student");
    res.status(200).json({
      success: true,
      data: students
    });
  } catch (error) {
    next(error);
  }
};

// Teacher: Delete Student
const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    await User.delete(id);
    res.status(200).json({
      success: true,
      message: "Student deleted successfully."
    });
  } catch (error) {
    next(error);
  }
};

// Student: Self Update
const updateSelf = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, password } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updatedUser = await User.update(userId, updateData);

    res.status(200).json({
      success: true,
      data: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAdmin,
  login,
  createTeacher,
  getTeachers,
  deleteTeacher,
  createStudent,
  getStudents,
  deleteStudent,
  updateSelf
};