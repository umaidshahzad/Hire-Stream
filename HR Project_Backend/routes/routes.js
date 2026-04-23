const router = require("express").Router();
const { auth, isRecruiter } = require("../middlewares/auth");

const { createUser, login, getUserByEmail } = require("../controllers/user_controller");
const { createCandidate, checkExistingApplication, getCandidateByEmail, getCandidateByName } = require("../controllers/candidate_controller");
const { createApplication, getAllApplications, updateApplicationStatus, getJobById } = require("../controllers/application_controller");
const { createInterview, getInterviewsByApplication, addFeedbackToInterview, getInterviewById, updateInterview, deleteInterview } = require("../controllers/interview_controller");
const { createjob, getAllJobs, getJobById: getJobByIdJob, updateJob, deleteJob, getJobsByDepartment, updateJobStatus,getOpenJobs } = require("../controllers/job_controller");
const { getDashboardStats } = require("../controllers/stats_controller");

//  USER ROUTES 
router.post("/signup",auth,isRecruiter,createUser);
router.post("/login", login);
router.get("/users/profile/:email", auth, getUserByEmail);

router.post("/apply", createCandidate);  // Renamed from /candidates for clarity
router.post("/candidates/check-application", checkExistingApplication);
router.get("/candidates/:email", getCandidateByEmail);
router.get("/candidates/name/:first_name/:last_name", getCandidateByName);

//  JOB ROUTES 
router.post("/createjobs", auth, isRecruiter, createjob);
router.get("/getjobs", getAllJobs);
router.get("/getopenjobs", getOpenJobs);
router.get("/getjobbyId/:id", getJobByIdJob);
router.put("/updatejobs/:id", auth, isRecruiter, updateJob);
router.delete("/deletejobs/:id", auth, isRecruiter, deleteJob);
router.get("/getjobsByDept/dept/:department", getJobsByDepartment);
router.put("/updatejobsStatus/:id", auth, isRecruiter, updateJobStatus);

//  APPLICATION ROUTES 
router.get("/getAllapplications", auth, isRecruiter, getAllApplications);
router.put("/applications/:id", auth, isRecruiter, updateApplicationStatus);

//  INTERVIEW ROUTES 
router.post("/createinterviews", auth, isRecruiter, createInterview);
router.get("/getinterviews/application/:applicationId", auth, getInterviewsByApplication);
router.patch("/add-feedback-interviews/:interviewId", auth, isRecruiter, addFeedbackToInterview);
router.get("/interviews/:interviewId", auth, getInterviewById);
router.put("/interviews/:interviewId", auth, isRecruiter, updateInterview);
router.delete("/interviews/:interviewId", auth, isRecruiter, deleteInterview);

//  DASHBOARD/STATS ROUTES
router.get("/dashboard/stats", auth, isRecruiter, getDashboardStats);

module.exports = router;
