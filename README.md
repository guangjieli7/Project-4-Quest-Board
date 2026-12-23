"Quest Board API"

An Express REST API that allows viewing and posting quests. Each quest has a title, difficulty, reward, and completed status.

Made using Express, Typescript, and Supabase.

Live API: https://project-4-quest-board.vercel.app

Note: This API is hosted on Vercel's free tier and may require time to wake up after a period of inactivity.

To run locally: (Node.js and npm required)

npm install

Create .env based on .env-example and fill in Supabase URL and secret key

npm run dev

Endpoints:

`GET /api/quests`

Retrieves all quests.

Optional query parameter: `status` only shows quests with that status. E.g. GET /api/quests?status=open

`GET /api/quests/:id`

Retrieves a specific quest by its id.

`POST /api/quests`

Creates a quest. All fields (title, status, reward, difficulty) must be filled.

`PATCH /api/quests/:id`

Updates one or more fields (title, status, reward, difficulty) of a quest by its id.

`DELETE /api/quests/:id`

Deletes a quest by its id.

Invalid requests return 400, missing routes or quests return 404, and server errors return 500.