import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("DB connected");
}).catch(()=>{
    console.log("DB error");
})

const workerschema = new mongoose.Schema({
    photo: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    number: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    date: {
        type: Date,
        required: true
    }
});

const worker = mongoose.model("worker", workerschema);

app.post("/worker", async (req, res) => {

    console.log(req.body);

    const newworker = await worker.create(req.body);

    res.status(201).json({
        msg: "Worker Added Successfully",
        worker: newworker
    });

});

app.get("/getworker" , async(req , res)=>{
    const workers = await worker.find();
    res.json({
        workers:workers
    })
})

app.delete("/worker/:id", async (req, res) => {

    const deletedworker = await worker.findByIdAndDelete(req.params.id);

    res.json({
        msg: "Worker Deleted Successfully",
        worker: deletedworker
    });

});

app.get("/", (req, res) => {
    res.send("BuildMate Backend is Running!");
});

app.listen(process.env.PORT, ()=>{
    console.log("Server rinning");
})