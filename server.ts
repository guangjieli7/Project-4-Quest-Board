import express from 'express'
import { logger } from './middleware/logger.js'
import questsRouter from './routes/quests.ts'

const app = express();

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));


app.use(logger)

app.use(express.json())

app.use("/api/quests", questsRouter)

export default app