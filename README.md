# NoteCode

A code-sharing app: write or paste a snippet, pick a language and theme, hit **Share**, and get an ID anyone can use to pull up the exact same snippet.

- **Frontend**: React (Vite) + [Monaco Editor](https://microsoft.github.io/monaco-editor/) (`@monaco-editor/react`)
- **Backend**: Node.js + Express, JSON-file storage by default (swappable for MongoDB, see below)

```
notecode-app/
├── client/     React app
└── server/     Express API
```

## Run it locally

**Backend**

```bash
cd server
npm install
cp .env.example .env
npm run dev        # http://localhost:4000
```

**Frontend** (in a second terminal)

```bash
cd client
npm install
cp .env.example .env    # VITE_API_URL should point at your API
npm run dev              # http://localhost:5173
```

Open `http://localhost:5173`. The editor loads with the default HTML sample; edit it, pick a language/theme, and click **Share** — it calls the API, gets back an id, and disables itself until you edit again. Paste that id into **Open** (or share a link like `/#<id>`) to load it elsewhere.

## API

| Method | Route                | Body                                  | Response                                    |
|--------|-----------------------|----------------------------------------|----------------------------------------------|
| POST   | `/api/snippets`       | `{ code, language, theme }`            | `201 { id, code, language, theme, createdAt }` |
| GET    | `/api/snippets/:id`   | —                                       | `200 { id, code, language, theme, createdAt }` or `404` |

## Deploying

### Backend → Render / Railway / Fly.io / Heroku
Any of these work well for a small Express app. General steps (Render shown):

1. Push this repo to GitHub.
2. Create a new **Web Service** on Render, point it at the repo, set the root directory to `server`.
3. Build command: `npm install` · Start command: `npm start`.
4. Add an environment variable `CLIENT_ORIGIN` set to your deployed frontend URL (you'll fill this in after the frontend is deployed).
5. Deploy. Note the resulting URL, e.g. `https://notecode-api.onrender.com`.

> The default JSON-file storage works fine for a demo, but most free hosts wipe the filesystem on redeploy/restart. For anything persistent, switch to MongoDB (see below) — the routes and frontend don't need to change either way.

### Frontend → Vercel / Netlify

1. Import the repo, set the root directory to `client`.
2. Build command: `npm run build` · Output directory: `dist`.
3. Add an environment variable `VITE_API_URL` set to your deployed backend URL (from the step above).
4. Deploy. Take the resulting URL back to your backend's `CLIENT_ORIGIN` env var and redeploy the backend so CORS allows it.

### Swapping in MongoDB instead of the JSON file

`server/storage.js` is the only file that talks to storage — the routes in `server.js` never change. To switch:

1. `npm install mongoose` in `server/`.
2. Add a `MONGODB_URI` to `.env` and connect to it at startup.
3. Replace the body of `saveSnippet` / `getSnippet` in `storage.js` with a Mongoose model:

```js
const snippetSchema = new mongoose.Schema({
  id: { type: String, unique: true },
  code: String,
  language: String,
  theme: String,
  createdAt: { type: Date, default: Date.now },
});
const Snippet = mongoose.model("Snippet", snippetSchema);

export async function saveSnippet(id, snippet) {
  return Snippet.create({ id, ...snippet });
}
export async function getSnippet(id) {
  return Snippet.findOne({ id }).lean();
}
```

## Notes on the implementation

- **Share button lifecycle**: enabled by default → disabled immediately after a successful save → re-enabled the instant the code, language, or theme changes (`shared` flips to `false` in `App.jsx` on any edit).
- **Default snippet**: the exact HTML sample from the brief, stored as a constant in `client/src/constants.js`, loaded on first render.
- **Skeleton loader**: shown in `EditorPanel` while a snippet is being fetched by ID.
- **Responsive**: toolbar and header wrap on narrow screens, the editor height shrinks, and the pinned ID card goes full-width below ~760px (see the media query in `client/src/index.css`).
