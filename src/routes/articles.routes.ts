import { Router } from "express";
import * as ArticlesController from '../controllers'

const router = Router();

router.get('/articles',ArticlesController.getAllArticles)
router.get('/articles/:id',ArticlesController.getArticleById)
router.post('/articles',ArticlesController.createArticle)
router.put('/articles/:id',ArticlesController.updateArticle)
router.delete('/articles/:id',ArticlesController.deleteArticle)
export default router;