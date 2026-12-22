# Chat-Bot

A Next.js website with an embedded AI support-chat widget.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```env
   OPENAI_API_KEY=your_openai_api_key
   # Optional. Defaults to gpt-4o-mini.
   OPENAI_MODEL=gpt-4o-mini

   # Required only for the Prisma-backed chat-history GET endpoint.
   DATABASE_URL=your_postgresql_connection_string
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Chat API

The widget sends a JSON request to `POST /api/chat`:

```json
{ "message": "Hello!" }
```

A successful response has this shape:

```json
{ "reply": "Hello! How can I help?" }
```

The route uses the OpenAI Chat Completions API. Set `OPENAI_API_KEY` in your local environment and in your deployment provider's server-side environment variables. Never expose this key in browser code or commit it to Git.

The endpoint returns a clear JSON error and an appropriate HTTP status if the message is invalid, the API key is missing, or the model request fails.

## Deploy

Deploy the project to your preferred Next.js host. Add `OPENAI_API_KEY` and, optionally, `OPENAI_MODEL` to the project's server-side environment variables, then redeploy.

The chat reply endpoint does not require a database. The existing `GET /api/chat` history endpoint still uses Prisma and requires a valid `DATABASE_URL` and compatible Prisma client setup.
