const db = require("../config/DbConnect");

const create_application = async (job_id, candidate_id) => {
    try {
        const sql = "INSERT INTO applications (job_id, candidate_id, status) VALUES (?, ?, 'Applied')";
        
        const [result] = await db.query(sql, [job_id, candidate_id]);
        return result;
    } catch (e) {
        console.error("Error in applicationModel:", e);
        throw e; 
    }
}

const findAll=async()=>{
    try {
        const sql="SELECT apps.id, j.title, c.first_name, c.last_name, c.email,c.phone, apps.status, apps.applied_date  FROM applications apps JOIN jobs j ON apps.job_id = j.id JOIN candidates c ON apps.candidate_id = c.id";
        const [rows]=await db.query(sql);
        return rows;

    } catch (error) {
        console.error("Error fetching applications:", error);
        throw new Error(error.message);
    }
}

const update_status=async(id,status)=>{
    try {
        const sql="UPDATE applications SET status = ? WHERE id = ?";
        const [result]=await db.query(sql,[status,id]);
        return result;
    } catch (error) {
        console.error("Error updating application status:", error);
        throw new Error(error.message);
    }
}

const check_duplicate = async (candidateId, jobId) => {
    try {
        const sql = "SELECT * FROM applications WHERE candidate_id = ? AND job_id = ?";
        const [rows] = await db.query(sql, [candidateId, jobId]);
        return rows.length > 0; // returns true if they already applied
    } catch (error) {
        console.error("Error checking duplicate application:", error);
        throw new Error(error.message);
    }
};

const find_job_by_id=async(id)=>{
    try {
        const sql="SELECT * FROM jobs WHERE id = ?";
        const [rows]=await db.query(sql,[id]);
        return rows[0] || null;
    } catch (error) {
        console.error("Error finding job by ID:", error);
        throw new Error(error.message);
    }
}

module.exports = { 
    create_application, 
    findAll, 
    update_status, 
    check_duplicate,
    find_job_by_id 
};