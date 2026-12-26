var express = require("express");
console.log("1");

var path = require("path");
var app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.get("/", function (req, resp) {
    resp.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(5500, function () {
    console.log("server started ");
});
app.get("/dash.html", function (req, resp) {
    resp.sendFile(path.join(__dirname, "public", "dash.html"));
});

var fileuploader=require("express-fileupload");
app.use(fileuploader());
var cloudinary=require("cloudinary").v2;
require("dotenv").config();
  
cloudinary.config({ 
            cloud_name:process.env.CLOUD_NAME, 
            api_key:process.env.CLOUD_API , 
            api_secret: process.env.CLOUD_KEY // Click 'View API Keys' above to copy your API secret
        });

var mysql=require("mysql2");
const { error } = require("console");


let url=process.env.AIVEN_URL;
        let mysqlCon=mysql.createConnection({uri:url,dateStrings:true});
        mysqlCon.connect(function(err){
                if(err==null)
                      console.log("Connected Successssfullllyyyyy") ;
                else
                        console.log(err.message);
        })

app.post("/signup",function(req,resp){
    var email = req.body.txtEmail;
    var password = req.body.txtPwd;
    var membership = req.body.utype;
    var date = new Date().toISOString().slice(0, 10);

     if (!email || !password || !membership) {
        return resp.status(400).send("fill all credentials");
    }

     mysqlCon.query("insert into userpro values(?,?,?,?,?)",[email,password,membership,date,1],function(err) {
        if(err==null)
              resp.send("Badhai!!!! Record Saved Successsfulllyyyy")  ;
        else
                resp.send(err.message);
    });
    })

    app.post("/login", function (req, resp) {
    let email = req.body.txtEmail2;
    let pwd = req.body.txtPwd2;

    mysqlCon.query("select * from userpro where emailid=?", [email], function (err, Result) {

        if (Result.length == 0)
           return resp.send("No User Found, Please Continue To SignUp");
        if (err == null) {
            if (Result[0].stataus != 0) {
                let chkPwd = Result[0].pwd;
                if (pwd == chkPwd)
                    //resp.send(right)
                    resp.send(Result[0].utype)
                else
                    resp.send("Wrong Credentials")
            }
            else {
                resp.send("User Blocked");
            }
        }
        else
            resp.send("DataBase Error");

        Result[0] = "";
    })
})
// function connectToDB() {
//     mysqlCon = mysql.createConnection({ uri: url, dateStrings: true });

//     mysqlCon.connect(function(err) {
//         if (err) {
//             console.log("Connection failed, retrying in 2s:", err.message);
//             setTimeout(connectToDB, 2000); // try again shortly
//         } else {
//             console.log("Connected Successssfullllyyyyy");
//         }
//     });

//     mysqlCon.on("error", function(err) {
//         console.log("Lost connection, reconnecting:", err.message);
//         connectToDB(); // <-- this is the actual fix: reconnect instead of crash
//     });
// }

// connectToDB();



// app.get("/donorprofile", function (req, resp) {
//      let path = __dirname;
//     let fullpath = path + '/public/donarpf.html';
//     resp.sendFile(fullpath);
// });


 app.post("/submit-donor",async function(req,resp){
    var email = req.body.txtEmaildonor;
    var name = req.body.txtnamedonor;
    var mob = req.body.txtmobdonor;
    var addr = req.body.txtadddonor;
    var city = req.body.txtcitydonor;

    let msg="File not Uploaded";
    let adhaarUrl="nopic.jpg";
    let ppUrl="nopic.jpg";
    if(req.files && req.files.profilepicdonor!=null)
    {
        let fileName=req.files.profilepicdonor.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.profilepicdonor.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
        {
            ppUrl=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("*** pic 1 *******")
            console.log(ppUrl);
      });
       
    }
    if(req.files && req.files.Adhaardonor!=null)
    {
        // try
        // {
        let fileName=req.files.Adhaardonor.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.Adhaardonor.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
        {
            adhaarUrl=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("******pic 2 ***")
            console.log(adhaarUrl);
      });
    // }
    // catch(err)
    // {
    //     console.log(err.message);
    // }
    }
   
     mysqlCon.query("insert into dprofiles values(?,?,?,?,?,?,?)",[email,name,mob,addr,city,adhaarUrl,ppUrl],function(err) {
        if(err==null)
              resp.send("Badhai!!!! Record Saved Successsfulllyyyy")  ;
        else
                resp.send(err.message);
    })

 })

 app.post("/update-record-donor", async function (req, resp) {
    console.log("clicked save");
     let msg="File not Uploaded";
    let adhaarUrl="nopic.jpg";
    let ppUrl="nopic.jpg";
    if(req.files && req.files.profilepicdonor!=null)
    {
        let fileName=req.files.profilepicdonor.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.profilepicdonor.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
        {
            ppUrl=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(ppUrl);
      });
       
    }
    if(req.files && req.files.Adhaardonor!=null)
    {
        let fileName=req.files.Adhaardonor.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.Adhaardonor.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
        {
            adhaarUrl=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(adhaarUrl);
      });
    }

     var email = req.body.txtEmaildonor;
    var name = req.body.txtnamedonor;
    var mob = req.body.txtmobdonor;
    var addr = req.body.txtadddonor;
    var city = req.body.txtcitydonor;
    
   [email,name,mob,addr,city,adhaarUrl,ppUrl]

    if (adhaarUrl == "nopic.jpg") {
        mysqlCon.query("update dprofiles set name=?, mobile=?, address=?, city=?, picpath=? where emailid=?",
            [name,mob,addr,city,ppUrl, email], function (err, respAry) {
                if (err == null)
                    resp.send("Profile Updated");
                else
                    resp.send(err.message);
            }
        )
    }
    else if (ppUrl == "nopic.jpg") {
        mysqlCon.query("update dprofiles set name=?, mobile=?, address=?, city=?, acardpath=? where emailid=?",
                [name,mob,addr,city,adhaarUrl,email], function (err, respAry) {
                if (err == null)
                    resp.send("Profile Modified");
                else
                    resp.send(err.message);
            }
        )
    }
    else {
        mysqlCon.query("update dprofiles set name=?, mobile=?, address=?,city=?,acardpath=?, picpath=? where emailid=?",
                 [name,mob,addr,city,adhaarUrl, ppUrl, email], function (err, respAry) {
                if (err == null)
                    resp.send("Profile Modified");
                else
                    resp.send(err.message);
            }
        )
    }

})

 app.post("/getdata",function(req,resp){
      var email = req.body.txtEmaildonor;
    mysqlCon.query("select * from dprofiles where emailid=?", [email], function (err, respAry) {
        if (err == null)
            {
                console.log(respAry);
                resp.send(respAry)  ;
              }
        else
            resp.send(err);
    })
})
app.get("/check-email-ajax",function(req,resp)
{
    let email=req.query.emailKuch;
      mysqlCon.query("select * from dprofiles where emailid=?",[email],function(err,resultJSONAry) {
        if(err==null)
              {
                if(resultJSONAry.length==1)
                    resp.send("Already Occupied");
                else
                    resp.send("Available");
                
              }
        else
                resp.send(err.message);
    })
})
app.post("/avail-med", async function(req,resp){
    let msg = "No pic selected"
    let medpicUrl = "nopic.jpg";
    if (req.files && req.files.medimg) {
        let fileName = req.files.medimg.name;
        let fullPath = __dirname + "/uploads/" + fileName;
        await req.files.medimg.mv(fullPath);
        msg = "Uploaded Successfully";

        await cloudinary.uploader.upload(fullPath).then(function (picUrlResult) {
            medpicUrl = picUrlResult.url;

        });
    }

    let email = req.body.txtEmailavailmed;
    let medname = req.body.txtmedname;
    let expdate = req.body.expdate;
    let company = req.body.txtcmpname;
    let qty = req.body.Qty;
    let packing = req.body.txtpacking;
    let info = req.body.txtotherinfo;

    mysqlCon.query("insert into medicines values(?,?,?,?,?,?,?,?,?)",
        [null, email, medname, expdate, company, packing, qty, info, medpicUrl], function (callbackerr) {
            if(callbackerr==null)
                resp.send("saved");
            else
                resp.send(callbackerr.message);
        })


})
 app.post("/avail-eqp",async function(req,resp){
    var email = req.body.txtEmailavaileqp;
    var eqptype = req.body.txtmedeqptype;
    var condition = req.body.txtcondition;
    var type = req.body.radio;
    var amnt = req.body.txtamount;
    var info = req.body.txtinfo;

    let msg="File not Uploaded";
    let pic1url="nopic.jpg";
    let pic2url="nopic.jpg";
    if(req.files && req.files.pic1!=null)
    {
        let fileName=req.files.pic1.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.pic1.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(function(picUrlResult)
        {
            pic1url=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("*** pic 1 *******");
      });
    }
    if(req.files && req.files.pic2!=null)
    {
      let fileName = req.files.pic2.name;
      let fullPath=__dirname+"/uploads/"+fileName;
      await req.files.pic2.mv(fullPath);
      await cloudinary.uploader.upload(fullPath).then(function(picUrlResult){
          pic2url=picUrlResult.url;
          console.log("*****pic2******");
      })  
    }
    mysqlCon.query("insert into quipments values(?,?,?,?,?,?,?,?,?)",[null,email,eqptype,condition,type,amnt,info,pic1url,pic2url],function(err) {
        if(err==null)
              resp.send("Badhai!!!! Record Saved Successsfulllyyyy")  ;
        else
                resp.send(err.message);
    })

})
app.get("/fetch-all",function(req,resp)
{
                                        //? is called in Parameter
     mysqlCon.query("select * from dprofiles ",function(err,resultJSONAry) {
        if(err==null)
              {
                //console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/do-delete",function(req,resp){
    let email= req.query.emailKeyKuch;
                                        //? is called in Parameter
     mysqlCon.query("delete from dprofiles where emailid=?",[email],function(err,result) 
     {
        if(err==null)
              {
                if(result.affectedRows==1)
                    resp.send("Record  Deleted Successsfulllyyyy")  ;
                else
                       resp.send("Invalid Email id")  ; 
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-med",function(req,resp)
{
    let email= req.query.email;
                                        //? is called in Parameter
     mysqlCon.query("select * from medicines where emailid = ? ",[email],function(err,resultJSONAry) {
        if(err==null)
              {
                //console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/delete-med",function(req,resp){
    let url= req.query.url;
                                        //? is called in Parameter
     mysqlCon.query("delete from medicines where picurl=?",[url],function(err,result) 
     {
        if(err==null)
              {
                if(result.affectedRows==1)
                    resp.send("Record  Deleted Successsfulllyyyy")  ;
                else
                       resp.send("Invalid Email id")  ; 
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-Eqp",function(req,resp)
{
    let email= req.query.email;
                                        //? is called in Parameter
     mysqlCon.query("select * from quipments where emailid = ? ",[email],function(err,resultJSONAry) {
        if(err==null)
              {
                //console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/delete-Eqp",function(req,resp){
    let url= req.query.url;
                                        //? is called in Parameter
     mysqlCon.query("delete from quipments where pic1url=?",[url],function(err,result) 
     {
        if(err==null)
              {
                if(result.affectedRows==1)
                    resp.send("Record  Deleted Successsfulllyyyy")  ;
                else
                       resp.send("Invalid Email id")  ; 
              }
        else
                resp.send(err.message);
    })
})
app.get("/update-password", function (req, resp) {
    let email = req.query.emailKuch;
    let oldPwd = req.query.oldPwdKuch;
    let newPwd = req.query.newPwdKuch;
    

    mysqlCon.query(
        "update userpro set pwd=? where emailid=? and pwd=?",
        [newPwd, email, oldPwd],
        function (err, result) {
            if (err == null) {
                if (result.affectedRows == 1)
                    resp.send("Password Updated Successfully...");
                else
                    resp.send("Invalid Email or Existing Password");
            }
            else
                resp.send(err.message);
        }
    );
});
app.get("/fetch-distinct-states",function(req,resp)
{
  
                                        //? is called in Parameter
     mysqlCon.query("select distinct city from dprofiles",function(err,resultJSONAry) {
        if(err==null)
              {
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-distinct-med",function(req,resp)
{
    let city=req.query.citykuch;
     mysqlCon.query("select distinct m.medname from medicines m inner join dprofiles d on m.emailid=d.emailid where d.city=?",[city],function(err,resultJSONAry) {
        if(err==null)
              {
                console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
             
                resp.send(err.message);
    })
})
 app.get("/fetch-allmed",function(req,resp){
   let med=req.query.medkuch;
   mysqlCon.query("select * from medicines where medname=?",[med],function(err,resultJSONAry) {
        if(err==null)
              {
                console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
             
                resp.send(err.message);
    })
 })
app.post("/Ngo-reg",async function(req,resp){
  let msg = "No pic selected"
    let picUrl = "nopic.jpg";
    if (req.files) {
        let fileName = req.files.proofimg.name;
        let fullPath = __dirname + "/uploads/" + fileName;
        await req.files.proofimg.mv(fullPath);
        msg = "Uploaded Successfully";

        await cloudinary.uploader.upload(fullPath).then(function (picUrlResult) {
            picUrl = picUrlResult.url;

        });
    }

    let email = req.body.txtEmailngo;
    let ngo = req.body.txtngoname;
    let regno = req.body.txtregno;
    let website = req.body.txtwebname;
    let since = req.body.since;
    let chairperson = req.body.txtchair;
    let works = req.body.txtworks;
    let regoffice = req.body.txtregoffice;
    let city = req.body.txtcity;
    let no = req.body.txtno;

    mysqlCon.query("insert into ngos values(?,?,?,?,?,?,?,?,?,?,?)",
        [email,ngo,regoffice,city,website,no,since,chairperson,works,regno,picUrl], function (callbackerr) {
            if(callbackerr==null)
                resp.send("saved");
            else
                resp.send(callbackerr.message);
        })

})
app.get("/fetch-ngos",function(req,resp)
{
    city=req.query.city;
                                        //? is called in Parameter
     mysqlCon.query("select * from ngos where city =? ",[city],function(err,resultJSONAry) {
        if(err==null)
              {
                //console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-distinct-city",function(req,resp)
{
  
                                        //? is called in Parameter
     mysqlCon.query("select distinct city from ngos",function(err,resultJSONAry) {
        if(err==null)
              {
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-Equipments-city",function(req,resp)
{
  
                                        //? is called in Parameter
     mysqlCon.query("select distinct city from quipments",function(err,resultJSONAry) {
        if(err==null)
              {
                resp.send(resultJSONAry)
                
              }
        else
                resp.send(err.message);
    })
})
app.get("/fetch-distinct-Eqp",function(req,resp)
{
    let city=req.query.citykuch;
     mysqlCon.query("select distinct m.equipment from quipments m inner join dprofiles d on m.emailid=d.emailid where d.city=?",[city],function(err,resultJSONAry) {
        if(err==null)
              {
                console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
             
                resp.send(err.message);
    })
})
app.get("/fetch-allEqp",function(req,resp){
   let med=req.query.medkuch;
   mysqlCon.query("select * from quipments where equipment=?",[med],function(err,resultJSONAry) {
        if(err==null)
              {
                console.log(resultJSONAry)
                resp.send(resultJSONAry)
                
              }
        else
             
                resp.send(err.message);
    })
 })
//  const {GoogleGenerativeAI}=require("@google/generative-ai");
// const genAI=new GoogleGenerativeAI("AQ.Ab8RN6LDQsbhVDTrC4BPJKyeP3boYBYXNydjMRWWmPEX634mDQ");
// const model=genAI.getGenerativeModel({model:"gemini-3.5-flash"});
//======
async function ai_fetchdata_aadhar(imgurl){
    const myprompt="Read the text on picture and tell all the information in aadhar card and give output STRICTLY in JSON format {aadhar_number:'',name:'',gender:'',dob:''} and also extract the date in the format which is accepted by sql table for date.Dont give output as string."
    const imageResp=await fetch(imgurl)
    .then((response) => response.arrayBuffer());
    const result=await model.generateContent([
        {
            inlineData:{
                data:Buffer.from(imageResp).toString("base64"),
                mimeType:"image/jpeg",
            },
        },
        myprompt,
    ]);
    console.log(result.response.text())
    const cleaned=result.response.text().replace(/```json|```/g,'').trim();
    const jsonData = JSON.parse(cleaned);
            console.log(jsonData);

    return jsonData
}
async function ai_fetchdata_aadharrear(imgurl){
    const myprompt="Read the text on picture and tell all the information in aadhar card and give output STRICTLY in JSON format {address:''}.Dont give output as string."
    const imageResp=await fetch(imgurl)
    .then((response) => response.arrayBuffer());
    const result=await model.generateContent([
        {
            inlineData:{
                data:Buffer.from(imageResp).toString("base64"),
                mimeType:"image/jpeg",
            },
        },
        myprompt,
    ]);
    console.log(result.response.text())
    const cleaned=result.response.text().replace(/```json|```/g,'').trim();
    const jsonData = JSON.parse(cleaned);
            console.log(jsonData);

    return jsonData
}


app.post("/ai-read-pic",async function(req,resp){
     let jsonResultFromAi;
     let msg="File not Uploaded";
    let myUrlfront="nopic.jpg";
    if(req.files!=null&&req.files.apicf!=null)
    {
        let fileName=req.files.apicf.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.apicf.mv(fullPath);
        msg="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(async function(picUrlResult)
        {
            myUrlfront=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(myUrlfront);
             jsonResultFromAi=await ai_fetchdata_aadhar(myUrlfront);
             console.log(jsonResultFromAi);
            //resp.send(jsonResultFromAi);

      });

    }
    let emailid=req.body.txtEmail;
    let mobile=req.body.mobile;
    let fronturl=myUrlfront;
    let name=jsonResultFromAi.name;
    let acardno=jsonResultFromAi.aadhar_number;
    let gender=jsonResultFromAi.gender;
    let dob=jsonResultFromAi.dob;
     let jsonResultFromAirear;
     let msgrear="File not Uploaded";
    let myUrlrear="nopic.jpg";
    if(req.files!=null&&req.files.apicr!=null)
    {
        let fileName=req.files.apicr.name;
        let fullPath=__dirname+"/uploads/"+fileName;
        await req.files.apicr.mv(fullPath);
        msgrear="Uploaded Successfully";

       await cloudinary.uploader.upload(fullPath).then(async function(picUrlResult)
        {
            myUrlrear=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log("************")
            console.log(myUrlrear);
             jsonResultFromAirear=await ai_fetchdata_aadharrear(myUrlrear);
             console.log(jsonResultFromAirear);
            //resp.send(jsonResultFromAi);

      });

    }
    let rearurl=myUrlrear;
    let address=jsonResultFromAirear.address;
    //=================
    mysqlCon.query("insert into needys values(?,?,?,?,?,?,?,?,?)",[emailid,mobile,fronturl,rearurl,name,acardno,address,gender,dob],function(err){
        if(err==null)
        {
            resp.sendFile(__dirname+"/public/response.html");
        }
        else
        {
            resp.send(err.message);
        }
    })


})
// app.post("/update-record-donor",function(req,resp){

// })
// app.post("/update-record-donor",function(req,resp){

// })




// var express = require("express");
// var path = require("path");
// var app = express();
 
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
 
// app.use(express.static(path.join(__dirname, "public")));
 
// app.get("/", function (req, resp) {
//     resp.sendFile(path.join(__dirname, "public", "index.html"));
// });
 
// app.listen(3000, function () {
//     console.log("server started ");
// });
 
// var fileuploader = require("express-fileupload");
// app.use(fileuploader());
// var cloudinary = require("cloudinary").v2;
// require("dotenv").config();
 
// cloudinary.config({
//     cloud_name: process.env.CLOUD_NAME,
//     api_key: process.env.CLOUD_API,
//     api_secret: process.env.CLOUD_KEY
// });
 
// var mysql = require("mysql2");
// var url = process.env.AIVEN_URL;
// var mysqlCon;
 
// // This runs ONCE, when the server starts up - not inside any route.
// // Every route below just uses the shared mysqlCon variable.
// function connectToDB() {
//     mysqlCon = mysql.createConnection({ uri: url, dateStrings: true, ssl: { rejectUnauthorized: true } });
 
//     mysqlCon.connect(function (err) {
//         if (err) {
//             console.log("Connection failed, retrying in 2s:", err.message);
//             setTimeout(connectToDB, 2000);
//         } else {
//             console.log("Connected Successssfullllyyyyy");
//         }
//     });
 
//     mysqlCon.on("error", function (err) {
//         console.log("Lost connection, reconnecting:", err.message);
//         connectToDB();
//     });
// }
 
// connectToDB();
 
// app.post("/signup", function (req, resp) {
//     var email = req.body.txtEmail;
//     var password = req.body.txtPwd;
//     var membership = req.body.utype;
//     var date = new Date().toISOString().slice(0, 10);
 
//     if (!email || !password || !membership) {
//         return resp.status(400).send("fill all credentials");
//     }
 
//     mysqlCon.query("insert into userpro values(?,?,?,?)", [email, password, membership, date], function (err) {
//         if (err == null)
//             resp.send("Badhai!!!! Record Saved Successsfulllyyyy");
//         else
//             resp.send(err.message);
//     })
// })
 
// app.post("/submit-donor", async function (req, resp) {
//     try {
//         var email = req.body.txtEmaildonor;
//         var name = req.body.txtnamedonor;
//         var mob = req.body.txtmobdonor;
//         var addr = req.body.txtadddonor;
//         var city = req.body.txtcitydonor
 
//         let adhaarUrl = "nopic.jpg";
//         let ppUrl = "nopic.jpg";
 
//         if (req.files && req.files.profilepicdonor != null) {
//             let fileName = req.files.profilepicdonor.name;
//             let fullPath = __dirname + "/uploads/" + fileName;
//             await req.files.profilepicdonor.mv(fullPath);
 
//             let picUrlResult = await cloudinary.uploader.upload(fullPath);
//             ppUrl = picUrlResult.url;
//             console.log("Profile pic uploaded:", ppUrl);
//         }
 
//         if (req.files && req.files.Adhaardonor != null) {
//             let fileName = req.files.Adhaardonor.name;
//             let fullPath = __dirname + "/uploads/" + fileName;
//             await req.files.Adhaardonor.mv(fullPath);
 
//             let picUrlResult = await cloudinary.uploader.upload(fullPath);
//             adhaarUrl = picUrlResult.url;
//             console.log("Aadhaar uploaded:", adhaarUrl);
//         }
 
//         mysqlCon.query(
//             "insert into dprofiles values(?,?,?,?,?,?,?)",
//             [email, name, mob, addr, city, adhaarUrl, ppUrl],
//             function (err) {
//                 if (err == null)
//                     resp.send("Badhai!!!! Record Saved Successsfulllyyyy");
//                 else
//                     resp.send(err.message);
//             }
//         )
//     } catch (err) {
//         console.log("submit-donor error:", err.message);
//         resp.status(500).send("Something went wrong uploading your profile: " + err.message);
//     }
// })
 
// app.post("/update-record-donor", function (req, resp) {
 
// })
// app.post("/avail-med", function (req, resp) {
// })
// app.post("/avail-eqp", function (req, resp) {
 
// })