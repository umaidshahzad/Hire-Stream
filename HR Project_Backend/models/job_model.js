const db = require("../config/DbConnect");

// Create a new job
const create_job = async (title, description, department, location, salary_range,  created_by) => {
    try {

        

        const sql = "INSERT INTO jobs (title, description, department, location, salary_range, created_by,status) VALUES (?, ?, ?, ?, ?, ?,'open')";
        const [rows] = await db.query(sql, [title, description, department, location, salary_range,  created_by]);
        
        return {
            success: true,
            jobId: rows.insertId,
            message: "Job created successfully"
        };
    } catch (error) {
        console.error("Error creating job:", error);
        throw new Error(error.message);
    }
};

// Get all jobs
const get_all_jobs = async () => {
    try {
        const sql = "SELECT *, (SELECT COUNT(*) FROM jobs) AS total_jobs FROM jobs ORDER BY created_by DESC";
        const [rows] = await db.query(sql);
        return rows;
    } catch (error) {
        console.error("Error fetching jobs:", error);
        throw new Error(error.message);
    }
};
const get_open_jobs = async () => {
    try {
        const sql = "SELECT *, (SELECT COUNT(*) FROM jobs WHERE status ='open') AS total_jobs FROM jobs WHERE status = 'open' ORDER BY created_at DESC;";
        const [rows] = await db.query(sql);
        return rows;
    } catch (error) {
        console.error("Error fetching jobs:", error);
        throw new Error(error.message);
    }
};

// Get job by ID
const get_job_by_id = async (id) => {
    try {
        if (!id) {
            throw new Error("Job ID is required");
        }
        const sql = "SELECT * FROM jobs WHERE id = ?";
        const [rows] = await db.query(sql, [id]);
        return rows[0] || null;
    } catch (error) {
        console.error("Error fetching job:", error);
        throw new Error(error.message);
    }
};

// Get jobs by department
const get_jobs_by_department = async (department) => {
    try {
        if (!department) {
            throw new Error("Department is required");
        }
        const sql = "SELECT * FROM jobs WHERE department = ? ";
        const [rows] = await db.query(sql, [department]);
        return rows;
    } catch (error) {
        console.error("Error fetching jobs by department:", error);
        throw new Error(error.message);
    }
};

// Update job
const update_job = async (id, title, description, department, location, salary, status) => {
    try {
        const sql = `
            UPDATE jobs 
            SET title = ?, description = ?, department = ?, location = ?, salary_range = ?, status = ? 
            WHERE id = ?
        `;
        
        const [result] = await db.query(sql, [title, description, department, location, salary, status, id]);
        return result;
    } catch (error) {
        throw new Error(error.message);
    }
};

// Delete job
const delete_job = async (id) => {
    try {
        if (!id) {
            throw new Error("Job ID is required");
        }
        const sql = "DELETE FROM jobs WHERE id = ?";
        const [rows] = await db.query(sql, [id]);
        return {
            success: true,
            affectedRows: rows.affectedRows,
            message: "Job deleted successfully"
        };
    } catch (error) {
        console.error("Error deleting job:", error);
        throw new Error(error.message);
    }
};

// Change job status
const update_job_status = async (id, status) => {
    try {
        if (!id || !status) {
            throw new Error("Job ID and status are required");
        }
        const sql = "UPDATE jobs SET status = ? WHERE id = ?";
        const [rows] = await db.query(sql, [status, id]);
        return {
            success: true,
            affectedRows: rows.affectedRows,
            message: "Job status updated successfully"
        };
    } catch (error) {
        console.error("Error updating job status:", error);
        throw new Error(error.message);
    }
};




module.exports = {
    create_job,
    get_all_jobs,
    get_job_by_id,
    get_jobs_by_department,
    update_job,
    delete_job,
    update_job_status,
    get_open_jobs
};