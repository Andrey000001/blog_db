import { Request,Response } from "express";
import pool from "../config/database";
import { ResultSetHeader } from "mysql2";


export const getAllArticles = async (req:Request,res: Response) => {
    const connection = await pool.getConnection();
    try {
        const [result] = await connection.query('SELECT * FROM articles') 
        const articles = result as any[];
     
        res.json({
            status: "success",
            count: articles.length,
            data: articles,
        })

    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong',
            error: err instanceof Error ? err.message : 'Unknown'
        })
    }finally {
        connection.release()
    }
}

export const getArticleById = async(req:Request,res: Response) => {
    const connection = await pool.getConnection();
try {
    const {id} = req.params
    const [result] = await connection.query(`SELECT * FROM articles WHERE article_id = ?`,[id])
    const articles = result as any[];

    if(articles.length === 0) 
        return res.status(404).json({
            status: 'error',
            message: 'Article not found'
        })
    res.json({
        status: 'success',
        data: articles[0],
    })
} catch (err) {
    res.status(500).json({
        status: 'error',
        message: 'Something wend wrong',
        error: err instanceof Error ? err.message : 'Unkown'
    })
}finally {
    connection.release()
}
}

export const createArticle = async(req: Request, res: Response) => {
    const connection = await pool.getConnection()
    try {
        const {user_id,title,content} = req.body 
         if(!content) {
            return res.status(400).json({error: 'Content is required'})
        }       
        const [result] = await connection.query<ResultSetHeader>(`INSERT INTO articles(user_id ,title ,content) VALUES(?,?,?)`,[user_id,title,content])
       
        res.json({
            status: 'success',
            message: 'Created',
            data: result.insertId
        })
        
    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong',
            error: err instanceof Error ? err.message : 'Unkown'
        })
    }finally {
        connection.release()
    }
}
export const updateArticle = async(req: Request, res:Response) => {
    const connection = await pool.getConnection();
   try {
    const { id  } = req.params;
    const {title,content} = req.body;

    const [result] = await connection.query(
        `SELECT * FROM articles WHERE article_id = ?`, [id]
    );
    const existingArticles = result as any[];

    if(existingArticles.length === 0) {
        return res.status(404).json({
            status: 'error',
            message: 'Article not found'
        })
    }

    await connection.query<ResultSetHeader>(
        `UPDATE articles SET title = ?,content = ? WHERE article_id = ?`, [title,content,id]
    )
    const [[updatedArticle]] = await connection.query('SELECT  * FROM articles WHERE article_id = ?',[id]) as any;
    res.json({
        status: 'success',
        message: 'Updated',
        data: updatedArticle
    })
   } catch (err) {
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong',
            error: err instanceof Error ? err.message : 'Unknown'
        })
   }finally {
        connection.release()
   }

};

export const deleteArticle = async(req:Request, res: Response) => {
    const connection = await pool.getConnection();

    try {
        const {id} = req.params

    const [result] = await connection.query(`SELECT article_id FROM articles WHERE article_id = ?`,[id])

    const articles = result as any[];
    if(articles.length === 0) {
        return res.status(404).json({
            status: 'error',
            message: 'Article not found'
        })
    }        
    const [deleteResult] = await connection.query<ResultSetHeader>('DELETE FROM articles WHERE article_id = ?',[id])

    res.json({
        status: 'success',
        message: 'The article deleted succesfully!',
        deletedCount: deleteResult.affectedRows,
    })

    } catch (err) {
        res.status(500).json({
            status: 'error',
            message: 'Something went wrong',
            error: err instanceof Error ? err.message : 'Unknown'
        })
    } finally {
        connection.release()
    }

}