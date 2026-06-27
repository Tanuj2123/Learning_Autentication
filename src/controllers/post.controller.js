const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
async function createPost(req,res){

    const data = req.body;
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({
            message:"unauthorized"
        });
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);

        const user = await userModel.findOne({
            _id:decoded.id
        });

        res.send(user);
    }
    catch(error){
        return res.status(401).json({
            message:"Invalid token"
        });
    }

}


module.exports = {createPost};