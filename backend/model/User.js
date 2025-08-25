import mongoose from "mongoose";
const {Schema} = mongoose

const User = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
})

const UserModel = mongoose.model("User", User)

export default UserModel;