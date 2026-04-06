import User from "../models/User.js";

// Get all users (admin only)
export const getUsers = async (req, res) => {
  try {
    const { role, status, search, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (role) query.role = role;
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await User.countDocuments(query);

    // Get user stats
    const stats = {
      total: await User.countDocuments(),
      admins: await User.countDocuments({ role: "admin" }),
      users: await User.countDocuments({ role: "user" }),
      blocked: await User.countDocuments({ status: "blocked" }),
    };

    res.json({
      success: true,
      users,
      stats,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single user
export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update user (admin)
export const updateUser = async (req, res) => {
  try {
    const { name, email, role, status, avatar } = req.body;
    
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent changing own admin role
    if (req.user.id === user._id.toString() && role && role !== "admin") {
      return res.status(400).json({ 
        success: false, 
        message: "Cannot remove your own admin role" 
      });
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.role = role || user.role;
    user.status = status || user.status;
    user.avatar = avatar !== undefined ? avatar : user.avatar;
    
    await user.save();

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete user (admin)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent deleting yourself
    if (req.user.id === user._id.toString()) {
      return res.status(400).json({ 
        success: false, 
        message: "Cannot delete your own account" 
      });
    }

    // Prevent deleting other admins
    if (user.role === "admin") {
      return res.status(400).json({ 
        success: false, 
        message: "Cannot delete admin users" 
      });
    }

    await User.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Block/Unblock user (admin)
export const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent blocking yourself
    if (req.user.id === user._id.toString()) {
      return res.status(400).json({ 
        success: false, 
        message: "Cannot block your own account" 
      });
    }

    user.status = user.status === "active" ? "blocked" : "active";
    await user.save();

    res.json({ 
      success: true, 
      user,
      message: user.status === "blocked" ? "User blocked successfully" : "User unblocked successfully"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Change user password (admin)
export const changeUserPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;
    
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ 
        success: false, 
        message: "Password must be at least 6 characters" 
      });
    }

    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: "Password changed successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export default {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
  changeUserPassword,
};
