
//fake data

const applications=[
        {id: 1, company: "Meta", status: "applied"},
        {id: 2, company: "OpenAI", status: "interview"}];

exports.getAllApplications=(request,response)=>{
    response.json(applications);
};

exports.getStatus=(request,response)=>{
    response.json({applied:1, interview:1});
};

exports.getApplicationbyID=(request,response)=>{
    const id=Number(request.params.id);
    const application=applications.find((app)=>app.id===id);

    if(!application){
        return response.status(404).json({success:false, error:"application not found"});
    }

    response.json(application);
};
//'exports' makes the function available to other files