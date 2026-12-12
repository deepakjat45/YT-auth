
import userModel from "../models/user.model.js";
import crypto from "crypto";

export async function register(req, res) {

    const {username, email, password} = req.body;

    const isAlreadyRegistered = await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    });
    
    if(isAlreadyRegistered){
        return res.status(400).json({message: "userName or email already registered"});
    }

    const hashedPassword = crypto.createHash("sha256").update(password).digest("hex");

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

}