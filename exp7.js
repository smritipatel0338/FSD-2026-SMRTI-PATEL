
const { MongoClient } = require("mongodb");

// MongoDB connection URL
const url = "mongodb://127.0.0.1:27017";

// Create MongoDB client
const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        // Create database
        const db = client.db("studentDB");

        // Create collection
        const collection = await db.createCollection("students");

        console.log("Database and Collection Created!");

        // Insert student records
        await collection.insertMany([
            { rollNo: 1, name: "Rahul", age: 20, course: "CSE" },
            { rollNo: 2, name: "Priya", age: 19, course: "ECE" },
            { rollNo: 3, name: "Aman", age: 21, course: "IT" }
        ]);

        console.log("Student Records Inserted!");

        // Display all records
        const students = await collection.find().toArray();

        console.log("Student Records:");
        console.log(students);

    } catch (error) {
        console.log(error);
    } finally {
        await client.close();
    }
}

main();