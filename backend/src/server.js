import express from "express"
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import path from "path";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

//  middleware 
if(process.env.NODE_ENV !== "production"){
    app.use(
        cors({
        origin: "http://localhost:5173",
    })
    );
}
app.use(express.json()); //this middleware parses JSON bodies: req.body
app.use(rateLimiter);

//Simple custom middlewate
/*
app.use((req,res,next) =>{
    console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
    next();     //calls getallnotes 
});
    MIDDLEWARE use cases:
        is good for auth check
        rate limiting - way to control how often someone can do something on a website or app
                ex: only 100 requests every 15 mins


*/

app.use("/api/notes", notesRoutes);

if(process.env.NODE_ENV ==="production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req,res) => {
        res.sendFile(path.join(__dirname,"../frontend","dist","index.html"))
})
}


//Want to connect db and then go to server for production grade applications
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT:", PORT);
});
});
