const db=require("../config/DbConnect")

const create=async(first_name,last_name,email,phone,resume_url)=>{
    try{
        const sql="INSERT INTO candidates (first_name, last_name, email, phone, resume_url) VALUES (?, ?, ?, ?, ?)";
        const [rows]=await db.query(sql,[first_name,last_name,email,phone,resume_url]);
        return rows;
    }
    catch(error){
        console.error("Error creating candidate:", error);
        throw new Error(error.message);
    }
}
const check_application_exists=async(email,job_id)=>{
    try{
        const sql="SELECT a.* FROM applications a JOIN candidates c ON a.candidate_id = c.id WHERE c.email = ? AND a.job_id = ?";
        const [rows]=await db.query(sql,[email,job_id]);
        return rows[0] || null;
    }
    catch(error){
        console.error("Error checking application existence:", error);
        throw new Error(error.message);
    }
}

const find_by_email=async(email)=>{
    try{
        const sql="SELECT * FROM candidates WHERE email = ?";
        const [rows]=await db.query(sql,[email]);
        return rows[0] || null;
    }
    catch(error){
        console.error("Error finding candidate by email:", error);
        throw new Error(error.message);
    }
}

const find_by_name=async(first_name,last_name)=>{
    try {
            const sql="SELECT * FROM candidates WHERE first_name = ? AND last_name = ?";
            const [rows]=await db.query(sql,[first_name,last_name]);
            return rows[0] || null;
    } catch (error) {
        console.error("Error finding candidate by name:", error);
        throw new Error(error.message);
    }
}

const find_by_id=async(id)=>{ 
    try {
        const sql="SELECT * FROM candidates WHERE id = ?";
        const [rows]=await db.query(sql,[id]);
        return rows[0] || null;
    } catch (error) {
        console.error("Error finding candidate by ID:", error);
        throw new Error(error.message);
    }
}

// Get all candidates
const get_all_candidates=async()=>{
    try {
        const sql="SELECT * FROM candidates";
        const [rows]=await db.query(sql);
        return rows;
    } catch (error) {
        console.error("Error fetching all candidates:", error);
        throw new Error(error.message);
    }
}

module.exports={
    create,
    check_application_exists,
    find_by_email,
    find_by_name,
    find_by_id,
    get_all_candidates
}