const db=require("../config/DbConnect")

const create_user=async(name,email,hashedpassword,role)=>{
    try{
        const sql="INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)"; 
        const [rows]=await db.query(sql,[name,email,hashedpassword,role]);
        return rows;
    }catch(error){
        console.error("Error creating user:", error);
        throw new Error(error.message);
    }
}

const find_by_mail=async(email)=>{
    try{
        const sql="SELECT * FROM users WHERE email = ?";
        const [rows]=await db.query(sql,[email]);
        return rows[0] || null;
    }catch(error){
        console.error("Error finding user by email:", error);
        throw new Error(error.message);
    }
}

module.exports={
    create_user,
    find_by_mail
}