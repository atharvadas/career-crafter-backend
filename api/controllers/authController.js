const pool = require('../config/db');
const bcrypt = require('bcryptjs');

exports.registerUser = async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {

      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });

    }

    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {

      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });

    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const newUser = await pool.query(
      'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
      [name, email, hashedPassword]
    );

    // Success response
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: newUser.rows[0]
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};

exports.loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    // Validation
    if (!email || !password) {

      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });

    }

    // Find user
    const user = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    // User not found
    if (user.rows.length === 0) {

      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });

    }

    // Compare passwords
    const validPassword = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!validPassword) {

      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });

    }

    // Generate JWT token
    const token = require('jsonwebtoken').sign(
      { id: user.rows[0].id, email: user.rows[0].email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Success response
    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email
      }
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: 'Server Error'
    });

  }

};
