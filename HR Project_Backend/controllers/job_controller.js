const job_model = require("../models/job_model");

const createjob = async (req, res) => {
    try {
        //console.log(req.user);
         const created_by = req.user.id; 
        const { title, description, department, location, salary_range} = req.body;
        
        if (!title || !created_by || description === undefined || department === undefined || location === undefined || salary_range === undefined) {
            throw new Error("All fields are required");
        }
        const result = await job_model.create_job(title, description, department, location, salary_range, created_by);
        res.status(201).json({
            message: "Job created successfully",
            data:result});
    } catch (error) {
        console.error("Error creating job:", error);
        res.status(500).json({ success: false, message:error.message });

    }



}

const getAllJobs=async(req,res)=>{
    try{
        const result=await job_model.get_all_jobs();
        res.status(200).json({
            message: "Jobs fetched successfully",
            data:result
        });


    }
    catch(error){
        console.error("Error fetching jobs:", error);
        res.status(500).json({ success: false, message: "Error fetching jobs" });
    }
}

const getJobById=async(req,res)=>{
    try{
        const id=req.params.id;
        const result=await job_model.get_job_by_id(id);
        if (!result) {
            return res.status(404).json({ success: false, message: "Job not found" });
        }
        res.status(200).json({
            message: "Job fetched successfully",
            data:result
        });
    } catch (error) {
        console.error("Error fetching job:", error);
        res.status(500).json({ success: false, message: "Error fetching job" });
    }
};
const getOpenJobs = async (req, res) => {
    try {
        const jobs = await job_model.get_open_jobs();

        if (!jobs || jobs.length === 0) {
            return res.status(200).json({
                success: true,
                message: "No open positions found at the moment.",
                data: [],
                total: 0
            });
        }

        res.status(200).json({
            success: true,
            message: "Open jobs fetched successfully",
            count: jobs.length,
            totalOpen: jobs[0].total_jobs, // Extracting the count from the subquery
            data: jobs
        });

    } catch (error) {
        console.error("Controller Error (getOpenJobs):", error);
        
        // 4. Send structured error response
        res.status(500).json({
            success: false,
            message: "Failed to load jobs. Please try again later.",
            error: error.message
        });
    }
};

const getJobsByDepartment=async(req,res)=>{
    try{
        const department=req.params.department;
        const result=await job_model.get_jobs_by_department(department);
        res.status(200).json({
            message: "Jobs fetched successfully",
            data:result
        });

    }catch (error) {
        console.error("Error fetching jobs by department:", error);
        res.status(500).json({ success: false, message: error.message });
    }



}

const updateJob = async (req, res) => {
    try {
        const id = req.params.id;
        const existingJob = await job_model.get_job_by_id(id);
        
        if (!existingJob) {
            return res.status(404).json({ success: false, message: "Job not found" });
        }
        const updatedTitle = req.body.title || existingJob.title;
        const updatedDescription = req.body.description || existingJob.description;
        const updatedDepartment = req.body.department || existingJob.department;
        const updatedLocation = req.body.location || existingJob.location;
        const updatedSalary = req.body.salary_range || existingJob.salary_range;
        const updatedStatus = req.body.status || existingJob.status;

        const result = await job_model.update_job(
            id, 
            updatedTitle, 
            updatedDescription, 
            updatedDepartment, 
            updatedLocation, 
            updatedSalary, 
            updatedStatus
        );

        res.status(200).json({
            success: true,
            message: "Job updated successfully",
            data: result
        });

    } catch (error) {
        console.error("Error updating job:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

const deleteJob=async(req,res)=>{
    try{
        const id=req.params.id;
        const result=await job_model.delete_job(id);
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Job not found" });
        }
        res.status(200).json({
            message: "Job deleted successfully",
            data: result
        });

    } catch (error) {
        console.error("Error deleting job:", error);
        res.status(500).json({ success: false, message: "Error deleting job" });
    }}

    const updateJobStatus=async(req,res)=>{ 
try{
    const id=req.params.id;
    const { status } = req.body;   
    if (!status) {
        throw new Error("Status is required");
    }  
    const result=await job_model.update_job_status(id, status);
    if (result.affectedRows === 0) {
        return res.status(404).json({ success: false, message: "Job not found" });
    }
    res.status(200).json({
        message: "Job status updated successfully",
        data: result
    });

}catch (error) {
    console.error("Error updating job status:", error);
    res.status(500).json({ success: false, message: error.message }); }


    }

module.exports = { getOpenJobs,createjob, getAllJobs, getJobById, getJobsByDepartment, updateJob, deleteJob, updateJobStatus };