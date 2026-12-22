// const mongoose = require("mongoose");

// const connectDB = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("MongoDB Connected Successfully!");
//     } catch (error) {
//         console.log("MongoDB Connection Failed:", error.message);
//         process.exit(1);
//     }
// };

// module.exports = connectDB;


const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 10000
        });

        console.log("MongoDB Connected Successfully!");

    } 
catch (error) {
    console.log("MongoDB Connection Failed!");
    console.log("Error:", error.message);

    if (error.reason?.servers) {
        for (const [address, server] of error.reason.servers) {
            console.log("Server:", address);
            console.log("Server Error:", server.error?.message);
        }
    }

    process.exit(1);
}

};

module.exports = connectDB;
