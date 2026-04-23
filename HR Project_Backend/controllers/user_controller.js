const user_model = require("../models/user_model");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
// Create a new user
const createUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email, and password are required"
            });
        }


       
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email format"
            });
        }

       
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long"
            });
        }

        // Check if user already exists
        const existingUser = await user_model.find_by_mail(email);
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User with this email already exists"
            });
        }

        // Set default role if not provided
        const userRole = role || 'recruiter';
        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await user_model.create_user(name, email, hashedPassword, userRole);

        return res.status(201).json({
            success: true,
            data: result,
            message: "User created successfully"
        });
    } catch (error) {
        console.error("Error in createUser controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error creating user"
        });
    }
};
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await user_model.find_by_mail(email);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        // 1. Create the Payload
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        };

        // 2. Generate Token
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
        
        const { password: userPass, ...userInfo } = user;

        
        res.cookie("token", token, { httpOnly: true });
        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: userInfo, 
            role: user.role
        });

    } catch (error) {
        console.error("Error in login controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error logging in"
        });
    }
}
// Get user by email
const getUserByEmail = async (req, res) => {
    try {
        const { email } = req.params;

        // Validate required fields
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const user = await user_model.find_by_mail(email);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Don't return password
        const { password, ...userWithoutPassword } = user;

        return res.status(200).json({
            success: true,
            data: userWithoutPassword,
            message: "User fetched successfully"
        });
    } catch (error) {
        console.error("Error in getUserByEmail controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching user"
        });
    }
};

module.exports = {
    createUser,
    getUserByEmail,
    login
};
