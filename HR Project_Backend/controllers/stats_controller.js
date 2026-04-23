const stats_model = require("../models/statsModel");


const getDashboardStats = async (req, res) => {
    try {
        const stats = await stats_model.getDashboardStats();

        return res.status(200).json({
            success: true,
            data: stats.data,
            message: "Dashboard statistics fetched successfully"
        });
    } catch (error) {
        console.error("Error in getDashboardStats controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching dashboard statistics"
        });
    }
};

module.exports = {
    getDashboardStats
};
