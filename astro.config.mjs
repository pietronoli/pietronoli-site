import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

// Solo in locale: fa rispondere /api/domanda come su Vercel, leggendo la chiave dal file .env.
const apiLocale = {
  name: 'api-locale',
  configureServer(server) {
    const env = loadEnv('development', process.cwd(), '');
    for (const k of ['ANTHROPIC_API_KEY', 'ANTHROPIC_BASE_URL', 'DEMO_MODEL', 'RESEND_API_KEY', 'NOTIFICHE_A', 'NOTIFICHE_DA']) if (env[k]) process.env[k] = env[k];
    server.middlewares.use('/api/domanda', async (req, res) => {
      let testo = '';
      for await (const pezzo of req) testo += pezzo;
      res.status = (n) => ((res.statusCode = n), res);
      res.json = (dati) => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(dati)); };
      try {
        req.body = testo ? JSON.parse(testo) : {};
        const { default: gestore } = await server.ssrLoadModule('/api/domanda.js');
        await gestore(req, res);
      } catch (e) {
        console.error(e);
        res.status(500).json({ errore: 'interno' });
      }
    });
  },
};

export default defineConfig({
  site: 'https://www.pietronoli.it',
  trailingSlash: 'never',
  vite: { plugins: [apiLocale] }
});
