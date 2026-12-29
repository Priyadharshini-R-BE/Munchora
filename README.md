# MUNCHORA demo website
## Run locally (Node 18+)
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # output in dist/
## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose Add New > Project and import it.
3. Framework: Vite. Build: `npm run build`. Output: `dist`. Deploy.
Or run `npx vercel` inside the folder.
## Before showing clients
- Edit `src/data.js`: WhatsApp number, phone, address, hours, map, socials, studio name and link.
- Check every photo matches its product. They load from Unsplash and were not visually verified.
