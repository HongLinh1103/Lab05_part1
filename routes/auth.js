const express = require("express");
const User = require("../models/User");


const router = express.Router();

// Đăng ký
router.post("/register", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = new User({ username, password });
        await user.save();
        res.json({ message: "User registered successfully" });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Đăng nhập
router.post("/login", async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(400).json({ error: "Invalid username" });
        }
        req.session.userId = user._id;

        // Tạo cookie thủ công (ngoài cookie connect.sid của session)
        res.cookie('sid', req.sessionID, {
            httpOnly: true,
            secure: false,
            maxAge: 1000 * 60 * 60,
        });
        res.json({ message: "Login successful" });
    } catch (err) {
        res.status(500).json({ error: 'Login failer' });
    }

});

// Đăng xuất
router.post("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) return res.status(500).json({ error: "Failed to logout" });

        //Clear cookie
        res.clearCookie('sid')
        res.clearCookie("connect.sid"); // Xóa cookie session
        res.json({ message: "Logged out successfully" });
    });
});

// Lấy profile (cần đăng nhập)
router.get("/profile", async (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    const user = await User.findById(req.session.userId).select("-password");
    res.json(user);
});

module.exports = router;
