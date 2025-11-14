const homepageController =(req,res )=>{
    res.send("hellow sir kaise ho ")
}

const userDataController =(req,res)=>{
    res.send("user data - sahil sir")
}



module.exports = {
    homepageController,
    userDataController
}