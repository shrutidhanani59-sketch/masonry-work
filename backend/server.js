
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({extended:true}));
app.use(cors());

// MongoDB Connection
// MongoDB Connection
let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {
        conn: null,
        promise: null
    };
}

const connectDB = async () => {

    if (cached.conn) {
        return cached.conn;
    }

    if (!cached.promise) {

        cached.promise = mongoose.connect(process.env.MONGODB_URI, {
            serverSelectionTimeoutMS: 10000
        }).then((mongoose) => {
            console.log("DB Connected Successfully");
            return mongoose;
        }).catch((error) => {
            cached.promise = null;
            throw error;
        });

    }

    cached.conn = await cached.promise;

    return cached.conn;
};

// Connect before API requests
app.use(async (req, res, next) => {

    try {
        await connectDB();
        next();

    } catch (error) {

        console.log("DB Connection Error:", error.message);

        res.status(500).json({
            msg: "Database Connection Failed",
            error: error.message
        });

    }

});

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
    },
    sides: {
        type: [String],
        default: []
    }
});

const worker = mongoose.model("worker", workerschema);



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

// Update Worker
app.patch("/worker/:id", async (req, res) => {
    try {
        const updatedworker = await worker.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedworker) {
            return res.status(404).json({
                msg: "Worker Not Found"
            });
        }

        res.status(200).json({
            msg: "Worker Updated Successfully",
            worker: updatedworker
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});
// ==============================================================================================

// workerinfo

const workerinfoschema = new mongoose.Schema({
    workerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "worker",
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    attendance: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    withdrawal: {
        type: Number,
        required: true
    },
    side: {
        type: String,
    default: ""
    }
});

const Workerinfo = mongoose.model("workerinfo", workerinfoschema);

app.post("/workerinfo", async (req, res) => {
    try {
        const info = await Workerinfo.create(req.body);

        res.status(201).json({
            msg: "Worker Info Added Successfully",
            worker: info
        });

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
});

// Get All Workers
app.get("/getworkerinfo/:workerId", async (req, res) => {
    try {
        const allinfo = await Workerinfo.find({
            workerId: req.params.workerId
        });

        res.status(200).json({ workers: allinfo });

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
});

app.delete("/workerinfo/:id", async (req, res) => {
    try {
        const deleted = await Workerinfo.findByIdAndDelete(req.params.id);

        res.status(200).json({
            msg: "Attendance Deleted Successfully",
            worker: deleted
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
