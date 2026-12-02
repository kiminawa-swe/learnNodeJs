// // console.log("order");
// // setTimeout(() => console.log("cooking"), 0);
// // console.log("next orders");

// const fs = require("fs");
// const path = require("path");
 
// const filePath = path.join(__dirname, "data.json");

// // Synchronous: blocks the thread until the read finishes
// // const data = fs.readFileSync(filePath, "utf-8");
// // console.log(data);

// //asynchronos 

// fs.readFile(filePath,'utf-8',(err,data)=>{
//     if(err)throw err;
//     console.log(data);
// })

// const newData={
//     applications:
//     [
//     {
//     "id": 2,
//     "company": "Company Name",
//     "role": "Data Engineer",
//     "status": "appllied",
//     "applyDate": "2026-11-25T08:00:00.000Z"
//     },{
//     "id": 3,
//     "company": "Company Name",
//     "role": "software Engineer",
//     "status": "appllying",
//     "applyDate": "2026-12-25T08:00:00.000Z"
//     }
//     ]
// }

// fs.writeFile(filePath,JSON.stringify(newData,null,2),(err)=>{
//     if(err)throw err;
//     console.log("async complete");
// })







//creating server without using Express/whtever
// const http=require("http");

// const server=http.createServer((request,response)=>{
//     if (request.url==="/" && request.method==="GET"){
//         response.writeHead(200,{"content-type":"text/plain"});
//         response.end("Welcome to Job tracker API");}
    
//      else if(request.url === "/health" && request.method === "GET") {
//     response.writeHead(200, { "Content-Type": "application/json" });
//     response.end(JSON.stringify({ status: "ok" }));}

//     else {
//     response.writeHead(404, { "Content-Type": "text/plain" });
//     response.end("Not found.");
//   }
// });


// server.listen(3000,()=>{
//     console.log("server is running on localhost:3000");
// });








//using express
// const express=require("express");

// const app=express();

// app.get("/",(request,response)=>{
//     response.send("Welcome to job tracker API");
// });

//   app.get("/applications/:id",(request,response)=>{
//        response.send('Fething application with ID ${request.params.id}');
//    });


//  app.get("/applications", (request, response) => {
//   const { status } = request.query;
  
//   response.send(`Fetching application with ID ${status}`);
//   console.log(`Filtering by status ${status}`);
// });



// app.listen(3000,()=>{
//     console.log("server is running on localhost:3000");
// });




//using MIDDLEWARE
const express=require("express");
const app=express();

//middleware to parse json
app.use(express.json());

//middleware to log request 
app.use((request,response,next)=>{
    console.log(request.method,request.url);
    next();
});

//import applications router 
const applicationsRouter=require("./routes/applications.routes");
app.use("/applications",applicationsRouter); //mount applications router
app.use("/stats",applicationsRouter);
app.use("/:id",applicationsRouter);


//simple root route 
app.get("/",(request,response)=>{
    response.send("Welcome to job tracker API");
});

//404 route handler
app.use((req,res)=>{
    res.status(404).json({success:false, error:"Route not found !"});
});
  

//500 global error  handler
app.use((error,request,response,next)=>{
 console.error(error);
 response.status(500).json({success:false, error:"something went wrong  "});
});


app.listen(3000,()=>{
    console.log("server is running on localhost:3000");
});