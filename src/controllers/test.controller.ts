import { Request, Response } from "express";
import pool from '../config/database'

export const testConection = async (req: Request,res: Response) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT 1 + 1 AS result');
        connection.release();
        res.json({
            success: true,
            message: 'Database connection successfuly',
            data: rows
        });
    } catch (err) {
        res.json({
            success: false,
            message: 'Database connection failed',
            error: err instanceof Error ? err.message : 'Unknown error'
        });
    }
}