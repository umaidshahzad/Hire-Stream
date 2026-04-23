const interview_model = require("../models/interviewModel");


const createInterview = async (req, res) => {
    try {
        const { applicationId, interviewDate, roundName, interviewerId } = req.body;

       
        if (!applicationId || !interviewDate || !roundName || !interviewerId) {
            return res.status(400).json({
                success: false,
                message: "Application ID, interview date, round name, and interviewer ID are required"
            });
        }

        const result = await interview_model.create(applicationId, interviewDate, roundName, interviewerId);

        return res.status(201).json({
            success: true,
            data: result,
            message: "Interview created successfully"
        });
    } catch (error) {
        console.error("Error in createInterview controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error creating interview"
        });
    }
};


const getInterviewsByApplication = async (req, res) => {
    try {
        const { applicationId } = req.params;


        if (!applicationId) {
            return res.status(400).json({
                success: false,
                message: "Application ID is required"
            });
        }

        const interviews = await interview_model.findByApplicationId(applicationId);

        return res.status(200).json({
            success: true,
            data: interviews,
            count: interviews.length,
            message: "Interviews fetched successfully"
        });
    } catch (error) {
        console.error("Error in getInterviewsByApplication controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching interviews"
        });
    }
};

const addFeedbackToInterview = async (req, res) => {
    try {
        const { interviewId } = req.params;
        const { feedback, score } = req.body;

        if (score !== undefined && (isNaN(score) || score < 0 || score > 100)) {
            return res.status(400).json({ success: false, message: "Score must be between 0 and 100" });
        }

        const result = await interview_model.addFeedback(interviewId, feedback, score);

        res.status(200).json({
            success: true,
            message: "Feedback updated successfully"
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


const getInterviewById = async (req, res) => {
    try {
        const { interviewId } = req.params;

        if (!interviewId) {
            return res.status(400).json({
                success: false,
                message: "Interview ID is required"
            });
        }

        const interview = await interview_model.getInterviewById(interviewId);

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: interview,
            message: "Interview fetched successfully"
        });
    } catch (error) {
        console.error("Error in getInterviewById controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error fetching interview"
        });
    }
};

const updateInterview = async (req, res) => {
    try {
        const { interviewId } = req.params;
        
        const existing = await interview_model.getInterviewById(interviewId);
        if (!existing) {
            return res.status(404).json({ success: false, message: "Interview not found" });
        }

        const interviewDate = req.body.interview_date || existing.interview_date;
        const roundName = req.body.round_name || existing.round_name;
        const interviewerId = req.body.interviewer_id || existing.interviewer_id;

        const result = await interview_model.updateInterview(
            interviewId, 
            interviewDate, 
            roundName, 
            interviewerId
        );

        return res.status(200).json({
            success: true,
            message: "Interview updated successfully"
        });
    } catch (error) {
        console.error("Update Error:", error);
        return res.status(500).json({ success: false, message: error.message });
    }
};


const deleteInterview = async (req, res) => {
    try {
        const { interviewId } = req.params;

        // Validate required fields
        if (!interviewId) {
            return res.status(400).json({
                success: false,
                message: "Interview ID is required"
            });
        }

        const result = await interview_model.deleteInterview(interviewId);

        return res.status(200).json({
            success: true,
            data: result,
            message: "Interview deleted successfully"
        });
    } catch (error) {
        console.error("Error in deleteInterview controller:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Error deleting interview"
        });
    }
};

module.exports = {
    createInterview,
    getInterviewsByApplication,
    addFeedbackToInterview,
    getInterviewById,
    updateInterview,
    deleteInterview
};
