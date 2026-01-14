import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import articles from './routes/articles.routes';

const PORT  = process.env.PORT || 5000;

const app = express()

app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cors())


app.use('/api',articles)

app.listen(PORT,() => {
    console.log(`Example app listening on port ${PORT}`);
})