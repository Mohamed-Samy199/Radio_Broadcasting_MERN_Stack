import mongoose from "mongoose";
import mysql2 from "mysql2";

export const DBConnect = async () => {
    const dbURI = process.env.DB_LOCAL || 'mongodb://localhost:27017/Camera';  // Fallback to local DB if DB_REMOTE is not defined

    if (!dbURI) {
        console.error("Database connection string missing.");
        throw new Error("Database connection string missing.");
    }

    try {
        const connection = await mongoose.connect(dbURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("DB Connection Successful.");
        return connection;
    } catch (err) {
        console.error("DB Connection Fail", err);
        throw err;
    }
};

export default DBConnect;

// change data from mysql to mongodb
export const unitConnection = async () => {
    const dbURI = process.env.DB_REMOTE || 'mongodb://localhost:27017/quiz';  // Fallback to local DB if DB_REMOTE is not defined

    if (!dbURI) {
        console.error("Database connection string missing.");
        throw new Error("Database connection string missing.");
    }

    try {
        const connection = await mongoose.createConnection(dbURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("DB Connection Successful.");
        return connection;
    } catch (err) {
        console.error("DB Connection Fail", err);
        throw err;
    }

}

// connect on mysql
// export const connectionMysql = mysql2.createConnection({
//     host: 'localhost',//127.0.0.1
//     user: 'root',
//     password: '',
//     database: 'quiz'
// });


// const mysql = require('mysql2/promise');

// async function connectToDatabase() {
//     const connection = mysql.createConnection({
//         host: 'localhost',
//         user: 'yourUsername',
//         password: 'yourPassword',
//         database: 'yourDatabase'
//     });

//     try {
//         await connection.connect();
//         console.log('Connected to database successfully');
//         // Your database operations here
//     } catch (err) {
//         console.error('Connection error:', err);
//         setTimeout(connectToDatabase, 5000); // Retry after 5 seconds
//     } finally {
//         if (connection) {
//             await connection.end();
//         }
//     }
// }

// connectToDatabase();
