const express = require("express");
const router = express.Router();
const User = require("../models/User");

console.log("userRoutes loaded - TEST123");
router.get("/hello", (req, res) => {
    console.log("HELLO ROUTE HIT");
    res.json({ message: "Hello Route Working" });
});
router.get("/abc", (req, res) => {
    res.json({ message: "ABC works" });
});
router.get("/users/test123", (req, res) => {
    res.json({ message: "users test works" });
});
// Create User
router.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Get All Users
router.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get Single User
router.get("/users/:id", async (req, res) => {
    console.log("GET SINGLE USER HIT");
    try {
        const user = await User.findById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Update User
router.put("/users/:id", async (req, res) => {
    try {
        console.log("PUT route hit!");
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
router.put("/test", (req, res) => {
    console.log("TEST PUT HIT");
    res.json({ message: "PUT is working" });
});
// Delete User
router.delete("/users/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;