import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

export const protectRoute = async(req,res,next) => {
try {
const token = req.cookies.jwt
if(!token) {
    return res.status(401).json({messege : "Unauthorized-No Token Provided"});
}
const decoded = jwt.verify(token,process.env.JWT_SECRET);

if(!decoded) {

    return res.status(401).json({messege : "Unauthorized- Invaild Token"})
}

const user = await User.findById(decoded.userId).select("-password");
if(!user){
    return res.status(404).json({messege:"User not found"});

}
req.user = user
next()





}catch (error) {
console.log("Error in protectRoute middleware",error.messege);
res.status(500).json({messege:"Internal server error"});


}
}