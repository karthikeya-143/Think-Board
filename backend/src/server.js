import express from "express";
import cors from "cors"
import dotenv from "dotenv"

import notesRoutes from "./routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
const PORT=process.env.PORT||5001
const app=express()

//middleware
app.use(cors({
  origin: "http://localhost:5173" // Must be passed as object
}));

app.use(express.json());//THIS MIDDLE WARE WILL PARSE JSON BODIES:REQ.BODY\
app.use(rateLimiter);



//our simple custom middleware
// app.use((req,res,next)=>{
//     console.log("we got a new request")
//     next();
// })
app.use("/api/notes",notesRoutes);
// app.use("/api/product",productRoutes);
connectDB().then(()=>{
    app.listen(PORT,()=>{
    console.log("server started on port:5001")
});
})



