import express from 'express'
import { logger } from './middleware/logger.js'
import { notFound, errorHandler } from './middleware/errors.js';
import questsRouter from './routes/quests.js'

const app = express();

const port = Number(process.env.PORT ?? 3000);

app.use(logger)

app.use(express.json())

app.use("/api/quests", questsRouter)

app.use(notFound);

app.use(errorHandler);

if (!process.env.VERCEL){
 app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
}

export default app