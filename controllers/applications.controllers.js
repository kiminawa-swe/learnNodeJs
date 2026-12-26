
const pool=require("../db");

const VALID_STATUSES=["applied", "interview", "offer", "rejected"];

function readData(){
    const raw=fs.readFileSync(dataFile,"utf-8");
    return JSON.parse(raw).applications;
}

//helper function to write

function writeData(applications){
    fs.writeFileSync(dataFile,JSON.stringify({applications},null,2));
}

exports.createApplications=async (request,response)=>{
    const {company,role,status}=request.body;

    if(!company||!role){
        return response.status(400).json({success: false ,error: "company and role must exist together"});
    }

    //check status valid or not
    if(status && !VALID_STATUSES.includes(status)){
        return response.status(400).json(
            {
                success: false,
                error:"only this is accepted: "+VALID_STATUSES.join(" ,")
            }
        );
    }

    const [result]=await pool.query("INSERT INTO APPLICATIONS(company,role,status) VALUES(?,?,?) ",[company,role,status||"applied"]);
    const [row]=await pool.query("SELECT * FROM APPLICATIONS WHERE ID=?",[result.insertId]);
     
    response.status(201).json(row[0]);
};


exports.getAllApplications= async (request,response)=>{
    //let applications=readData();
    
    const{company,status}=request.query;

    const sql="SELECT * FROM APPLICATIONS WHERE 1=1";
    const params=[];
    if(company){
        //applications=applications.filter((app)=>app.company.toLowerCase().includes(company.toLowerCase()));
        sql += "AND COMPANY like ?";
        params.push('%{company}%');
    }

    if(status){
        //applications=applications.filter((app)=>app.status===status);
        sql+="AND STATUS = ?";
        params.push(status);
    }

    const [rows]=await pool.query(sql,params);
    response.json(rows);
};

exports.getStatus=async(request,response)=>{
    //const applications=readData();
    const[rows]=await pool.query('SELECT status,COUNT(*) as count FROM APPLICATIONS GROUP BY status');
    const byStatus={};
     let total=0;
    for(const row of rows){
        byStatus[row.status]=row.count;
        total+=row.count;
    }   
    
    response.json({total ,byStatus});

};

exports.getApplicationbyID= async (request,response)=>{
    const id=Number(request.params.id);
    const [rows]=await pool.query("SELECT * FROM APPLICATIONS WHERE ID=?",[id]);

    if(rows.length==0){
        return response.status(404).json({success:false, error:"application not found"});
    }

    response.json(rows[0]);
};
//'exports' makes the function available to other files

exports.updateApplications=async(request,response)=>{
    const id=Number(request.params.id);
    const {company,role,status}=request.body;

    //validation for status
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
  return response.status(400).json({
    success: false,
    error: "status must be one of: " + VALID_STATUSES.join(", ")
  });
}

    await pool.query(
        `
        UPDATE APPLICATIONS
        Set company=Coalesce(?,company),
            role=Coalesce(?,role),
            status=Coalesce(?,status)
   
            where id=?`,
            [company ?? NULL,role ?? NULL,status ?? NULL,id]
        );

    
    //writeData(applications);

    const [rows]=await pool.query('SELECT * FROM APPLICATIONS where id=?',[id]);

    if(rows.length==0){
        return response.status(404).json({success:false, error:"applications not found"});
    }
    response.json(rows[0]);
}

exports.deleteApplication=async (request,response)=>{

    const id=Number(request.params.id);
   
    const[result]=await pool.query('DELETE FROM APPLICATIONS WHERE ID=?',[id]);

    if(result.affectedRows===0){
        return response.status(404).json({success:"false" ,error:"application not found"})
    }

    response.status(204).end(); //means=> nothing done , everything works


}