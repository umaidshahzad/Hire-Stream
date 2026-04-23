const candidate_model = require("../models/candidate_model");
const application_model = require("../models/application_model");

const createCandidate = async (req, res) => {
    try {
        const { first_name, last_name, email, phone, resume_url, job_id } = req.body;

        // 1. Validation
        if (!email || !job_id || !first_name) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }

        // 2. FIND OR CREATE CANDIDATE
        let candidate = await candidate_model.find_by_email(email);
        let candidateId;

        if (candidate) {
            candidateId = candidate.id;
        } else {
            const newCandidate = await candidate_model.create(first_name, last_name, email, phone, resume_url);
            candidateId = newCandidate.insertId;
        }

        // 3. CHECK IF ALREADY APPLIED FOR *THIS* SPECIFIC JOB
        // Deep Theory: We don't want 2 rows for the same person on the same job.
        const alreadyApplied = await application_model.check_duplicate(candidateId, job_id);
        if (alreadyApplied) {
            return res.status(400).json({ 
                success: false, 
                message: "You have already applied for this position." 
            });
        }

        // 4. CREATE THE APPLICATION
        const result = await application_model.create_application(job_id, candidateId);

        return res.status(201).json({
            success: true,
            applicationId: result.insertId,
            message: "Application submitted successfully!"
        });

    } catch (error) {
        console.error("ApplyToJob Error:", error);
        res.status(500).json({ success: false, message: "Server error during application" });
    }
};

const checkExistingApplication = async (req, res) => {
    try {
        const { email, job_id } = req.body;

        if (!email || !job_id) {
            return res.status(400).json({ success: false, message: "Email and Job ID are required" });
        }
        const application = await candidate_model.check_application_exists(email, job_id);

        return res.status(200).json({
            success: true,
            exists: !!application,
            message: application ? "This candidate has already applied for this job" : "No previous application found"
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: "Error checking application status" });
    }
};

const getCandidateByEmail = async (req, res) => {
    try {
        const { email } = req.params;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required"
            });
        }

        const candidate = await candidate_model.find_by_email(email);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: candidate,
            message: "Candidate fetched successfully"
        });
    } catch (error) {
        console.error("Error in getCandidateByEmail controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching candidate"
        });
    }
};


const getCandidateByName = async (req, res) => {
    try {
        const { first_name, last_name } = req.params;

        if (!first_name || !last_name) {
            return res.status(400).json({
                success: false,
                message: "First name and last name are required"
            });
        }

        const candidate = await candidate_model.find_by_name(first_name, last_name);

        if (!candidate) {
            return res.status(404).json({
                success: false,
                message: "Candidate not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: candidate,
            message: "Candidate fetched successfully"
        });
    } catch (error) {
        console.error("Error in getCandidateByName controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching candidate"
        });
    }
};

module.exports = {
    createCandidate,
    checkExistingApplication,
    getCandidateByEmail,
    getCandidateByName
};
