
//fake data

// const applications=[
//         {id: 1, company: "Meta", status: "applied"},
//         {id: 2, company: "OpenAI", status: "interview"}];

//real data.json

const fs=require("fs");
const path=require("path");

const dataFile=path.join(__dirname,"../data.json");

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
    response.json(readData());
};

exports.getStatus=(request,response)=>{
    response.json({applied:1, interview:1});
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

    if(index===undefined){
        return response.status(404).json({success:"false" ,error:"index not found"})
    }

    applications.splice(index,1);

    writeData(applications);
    response.status(204).end(); //means=> nothing done , everything works


}