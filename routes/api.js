const  router =  require ("express").Router()
    const userController = require ("../controllers/user")
   // console.log(userController)

// router.get("/",(req,res)=>{
//     res.send("hellow sir")
// })
 router.get("/",userController.homepageController)
 router.get("/user",userController.userDataController)  //api prefex api router  /user request frotned  userdata controller




module.exports = router