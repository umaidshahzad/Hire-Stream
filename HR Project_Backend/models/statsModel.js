const db = require("../config/DbConnect");


const getDashboardStats = async () => {
    try {
        // 1. Core Counts
        const jobsSql = "SELECT COUNT(*) as total FROM jobs";
        const candidatesSql = "SELECT COUNT(*) as total FROM candidates";
        const applicationsSql = "SELECT COUNT(*) as total FROM applications";
        const interviewsSql = "SELECT COUNT(*) as total FROM interviews";
        
        // 2. Status Breakdown (This fills the 'Application Status Overview' section)
        // We use a GROUP BY to get counts for every status automatically
        const statusSql = "SELECT status, COUNT(*) as count FROM applications GROUP BY status";

        // 3. Quick Stats
        const openJobsSql = "SELECT COUNT(*) as total FROM jobs WHERE status = 'open'";
        const pendingReviewsSql = "SELECT COUNT(*) as total FROM applications WHERE status = 'Applied' OR status = 'Screening'";

        // Execute all queries
        const [jobsRes] = await db.query(jobsSql);
        const [candidatesRes] = await db.query(candidatesSql);
        const [appsRes] = await db.query(applicationsSql);
        const [interviewsRes] = await db.query(interviewsSql);
        const [statusRes] = await db.query(statusSql);
        const [openRes] = await db.query(openJobsSql);
        const [pendingRes] = await db.query(pendingReviewsSql);

        // Process statusRes array into a single object for easy frontend use
        // Transform [{status: 'Applied', count: 5}] into { applied: 5 }
        const statusMap = {};
        statusRes.forEach(item => {
            // We convert to lowercase to match your frontend keys (stats?.applicationsByStatus?.applied)
            statusMap[item.status.toLowerCase()] = item.count;
        });

        return {
            success: true,
            data: {
                totalJobs: jobsRes[0].total,
                totalCandidates: candidatesRes[0].total,
                totalApplications: appsRes[0].total,
                totalInterviews: interviewsRes[0].total,
                applicationsByStatus: statusMap,
                openPositions: openRes[0].total,
                pendingReviews: pendingRes[0].total
            },
            message: "Dashboard stats fetched successfully"
        };
    } catch (error) {
        console.error("Error in stats_model:", error);
        throw new Error(error.message);
    }
};

module.exports = {
    getDashboardStats
};