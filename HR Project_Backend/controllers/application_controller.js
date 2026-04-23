const application_model = require("../models/application_model");


const createApplication = async (req, res) => {
    try {
        const { job_id, candidate_id } = req.body;

        if (!job_id || !candidate_id) {
            return res.status(400).json({
                success: false,
                message: "Job ID and Candidate ID are required"
            });
        }

        const result = await application_model.create_application(job_id, candidate_id);

        return res.status(201).json({
            success: true,
            data: result,
            message: "Application created successfully"
        });
    } catch (error) {
        console.error("Error in createApplication controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error creating application"
        });
    }
};

const getAllApplications = async (req, res) => {
    try {
        const applications = await application_model.findAll();

        return res.status(200).json({
            success: true,
            data: applications,
            count: applications.length,
            message: "Applications fetched successfully"
        });
    } catch (error) {
        console.error("Error in getAllApplications controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching applications"
        });
    }
};

const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Application ID is required"
            });
        }

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Status is required"
            });
        }

        // Validate status value
        const validStatuses = ["Applied","Screening", "Interviewing","Offer", "Hired", "Rejected"];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: `Invalid status. Allowed values: ${validStatuses.join(", ")}`
            });
        }

        await application_model.update_status(id, status);

        return res.status(200).json({
            success: true,
            message: `Application status updated to ${status} successfully`
        });
    } catch (error) {
        console.error("Error in updateApplicationStatus controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error updating application status"
        });
    }
};


const getJobById = async (req, res) => {
    try {
        const { jobId } = req.params;

        // Validate required fields
        if (!jobId) {
            return res.status(400).json({
                success: false,
                message: "Job ID is required"
            });
        }

        const job = await application_model.find_job_by_id(jobId);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: job,
            message: "Job fetched successfully"
        });
    } catch (error) {
        console.error("Error in getJobById controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching job"
        });
    }
};

module.exports = {
    createApplication,
    getAllApplications,
    updateApplicationStatus,
    getJobById
};
