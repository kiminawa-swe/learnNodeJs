
//fake data

// const applications=[
//         {id: 1, company: "Meta", status: "applied"},
//         {id: 2, company: "OpenAI", status: "interview"}];

//real data.json

const fs=require("fs");
const path=require("path");

const dataFile=path.join(__dirname,"../data.json");

const VALID_STATUSES=["applied", "interview", "offer", "rejected"];

function readData(){
    const raw=fs.readFileSync(dataFile,"utf-8");
    return JSON.parse(raw).applications;
}

//helper function to write

function writeData(applications){
    fs.writeFileSync(dataFile,JSON.stringify({applications},null,2));
}

exports.createApplications=(request,response)=>{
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

    const applications=readData();
    const nextID=
    applications.length >0 ?
     Math.max(...applications.map((app)=>app.id))+1 
     :1;

        const newApplications={id: nextID,company,role, status:status || "applied"};


        //console.log(applications);

        applications.push(newApplications);
        writeData(applications);


     
    response.status(201).json(newApplications);
};


exports.getAllApplications=(request,response)=>{
    let applications=readData();
    
    const{company,status}=request.query;

    if(company){
        applications=applications.filter((app)=>app.company.toLowerCase().includes(company.toLowerCase()));
    }

    if(status){
        applications=applications.filter((app)=>app.status===status);
    }

    response.json(applications);
};

exports.getStatus=(request,response)=>{
    const applications=readData();
    const stats={};

    for(const app of applications){
        stats[app.status]=(stats[app.status]||0)+1;
    }

    response.json({Total:applications.length ,byStatus:stats});

};

exports.getApplicationbyID=(request,response)=>{
    const id=Number(request.params.id);
    const application=readData().find((app)=>app.id===id);

    if(!application){
        return response.status(404).json({success:false, error:"application not found"});
    }

    response.json(application);
};
//'exports' makes the function available to other files

exports.updateApplications=(request,response)=>{
    const id=Number(request.params.id);
    const applications=readData();
    const application=applications.find((app)=>app.id===id);

    if(!application){
        return response.status(404).json({success:false,error:" application not found"});

    }

    const {company,role,status}=request.body;

    //validation for status
    if (status !== undefined && !VALID_STATUSES.includes(status)) {
  return response.status(400).json({
    success: false,
    error: "status must be one of: " + VALID_STATUSES.join(", ")
  });
}

    if(company!==undefined){
        application.company=company;
    }

    if(role!==undefined){
        application.role=role;
    }

    if(status!==undefined){
        application.status=status;
    }

    writeData(applications);
    response.json(application);
}

exports.deleteApplication=(request,response)=>{

    const id=Number(request.params.id);
    const applications=readData();
    const index=applications.findIndex((app)=>app.id===id);

    if(index===-1){
        return response.status(404).json({success:"false" ,error:"index not found"})
    }

    applications.splice(index,1);

    writeData(applications);
    response.status(204).end(); //means=> nothing done , everything works


}