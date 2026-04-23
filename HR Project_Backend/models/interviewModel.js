const db = require("../config/DbConnect");


const create = async (applicationId, interviewDate, roundName, interviewerId) => {
    try {
        if (!applicationId || !interviewDate || !roundName || !interviewerId) {
            throw new Error("Application ID, interview date, round name, and interviewer ID are required");
        }

        const sql = "INSERT INTO interviews (application_id, interview_date, round_name, interviewer_id) VALUES (?, ?, ?, ?)";
        const [rows] = await db.query(sql, [applicationId, interviewDate, roundName, interviewerId]);

        return {
            success: true,
            interviewId: rows.insertId,
            message: "Interview round created successfully"
        };
    } catch (error) {
        console.error("Error creating interview:", error);
        throw new Error(error.message);
    }
};

const findByApplicationId = async (applicationId) => {
    try {
        if (!applicationId) {
            throw new Error("Application ID is required");
        }

        const sql = "SELECT * FROM interviews WHERE application_id = ? ORDER BY interview_date ASC";
        const [rows] = await db.query(sql, [applicationId]);

        return rows;
    } catch (error) {
        console.error("Error fetching interviews:", error);
        throw new Error(error.message);
    }
};

const addFeedback = async (interviewId, feedback, score) => {
    try {
        const [existing] = await db.query("SELECT feedback, score FROM interviews WHERE id = ?", [interviewId]);
        if (existing.length === 0) throw new Error("Interview not found");

        const finalFeedback = feedback !== undefined ? feedback : existing[0].feedback;
        const finalScore = score !== undefined ? score : existing[0].score;

        // 3. Update
        const sql = "UPDATE interviews SET feedback = ?, score = ? WHERE id = ?";
        const [result] = await db.query(sql, [finalFeedback, finalScore, interviewId]);

        return result;
    } catch (error) {
        throw new Error(error.message);
    }
};

const getInterviewById = async (interviewId) => {
    try {
        if (!interviewId) {
            throw new Error("Interview ID is required");
        }

        const sql = "SELECT * FROM interviews WHERE id = ?";
        const [rows] = await db.query(sql, [interviewId]);

        return rows[0] || null;
    } catch (error) {
        console.error("Error fetching interview:", error);
        throw new Error(error.message);
    }
};

const updateInterview = async (interviewId, interviewDate, roundName, interviewerId) => {
    try {
        if (!interviewId) {
            throw new Error("Interview ID is required");
        }

        const sql = "UPDATE interviews SET interview_date = ?, round_name = ?, interviewer_id = ? WHERE id = ?";
        const [rows] = await db.query(sql, [interviewDate, roundName, interviewerId, interviewId]);

        if (rows.affectedRows === 0) {
            throw new Error("Interview not found");
        }

        return {
            success: true,
            affectedRows: rows.affectedRows,
            message: "Interview updated successfully"
        };
    } catch (error) {
        console.error("Error updating interview:", error);
        throw new Error(error.message);
    }
};

const deleteInterview = async (interviewId) => {
    try {
        if (!interviewId) {
            throw new Error("Interview ID is required");
        }

        const sql = "DELETE FROM interviews WHERE id = ?";
        const [rows] = await db.query(sql, [interviewId]);

        if (rows.affectedRows === 0) {
            throw new Error("Interview not found");
        }

        return {
            success: true,
            affectedRows: rows.affectedRows,
            message: "Interview deleted successfully"
        };
    } catch (error) {
        console.error("Error deleting interview:", error);
        throw new Error(error.message);
    }
};

module.exports = {
    create,
    findByApplicationId,
    addFeedback,
    getInterviewById,
    updateInterview,
    deleteInterview
};
