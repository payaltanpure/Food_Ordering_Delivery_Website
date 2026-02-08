import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb+srv://payal:Payal2005@cluster0.fvqoyfe.mongodb.net/').then(()=>console.log("DB Connected"));
    
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.