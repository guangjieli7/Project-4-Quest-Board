import express from 'express'
import { logger } from './middleware/logger.js'
import { notFound, errorHandler } from './middleware/errors.js';
import questsRouter from './routes/quests.ts'

const app = express();

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));

app.use(logger)

app.use(express.json())

app.use("/api/quests", questsRouter)

app.use(notFound);

app.use(errorHandler);

export default app