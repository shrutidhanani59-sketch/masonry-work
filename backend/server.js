
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

// MongoDB Connection
const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    await mongoose.connect(process.env.MONGODB_URI);
};

// Worker Schema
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

// MongoDB middleware
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.log("DB ERROR:", error.message);

        res.status(500).json({
            msg: "Database Connection Failed",
            error: error.message
        });
    }
});

// Home Route
app.get("/", (req, res) => {
    res.send("BuildMate Backend is Running!");
});

// Add Worker
app.post("/worker", async (req, res) => {
    try {
        const newworker = await worker.create(req.body);

        res.status(201).json({
            msg: "Worker Added Successfully",
            worker: newworker
        });
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// Get All Workers
app.get("/getworker", async (req, res) => {
    try {
        const workers = await worker.find();

        res.status(200).json({
            workers: workers
        });
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// Delete Worker
app.delete("/worker/:id", async (req, res) => {
    try {
        const deletedworker = await worker.findByIdAndDelete(req.params.id);

        res.json({
            msg: "Worker Deleted Successfully",
            worker: deletedworker
        });
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// Vercel
export default app;

// Local development
if (process.env.NODE_ENV !== "production") {
    app.listen(process.env.PORT || 3000, () => {
        console.log("Server running");
    });
}
