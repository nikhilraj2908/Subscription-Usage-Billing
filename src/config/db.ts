import mysql from 'mysql2/promise';

import dotenv from 'dotenv';
dotenv.config();

export const db=mysql.createPool({
    host:process.env.DB_HOST || 'localhost',
    user:process.env.DB_USER || 'root',
    password:process.env.DB_PASSWORD || '1234',
    database:process.env.DB_NAME || 'billing_system',
    port:parseInt(process.env.DB_PORT || '3306'),
})

export const testDB=async()=>{
    try {
        const connection = await db.getConnection();
        console.log('Database connection successful');
        connection.release();
    } catch (error) {
        console.error('Database connection failed:', error);
    }
}