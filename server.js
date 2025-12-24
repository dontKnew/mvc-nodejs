import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { logger } from './src/middleware/globalLogger.js';



const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Load Middleware : Global Level
// app.use(logger);                      

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));


app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Auto-load all route files
const routesPath = path.join(__dirname, 'src', 'routes');
fs.readdirSync(routesPath).forEach(async (file) => {
  if (file.endsWith('.js')) {
    const routeModule = await import(`./src/routes/${file}`);
    app.use('/', routeModule.default);
  }
});
app.use("/", express.static(path.join(__dirname, 'public'))); // for static files
// End of Auto-load all route files

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
