require('dotenv').config();

const express = require('express');
const path = require('path');
const helmet = require('helmet');
const { execSync } = require('child_process');
const db = require('./models/index.js');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ------------------------------------------------------------
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(express.json({ limit: '10kb' }));

// ---- Static Files ----------------------------------------------------------
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---- API Routes -----------------------------------------------------------
app.use('/api', routes);

// ---- Global Error Handler --------------------------------------------------
app.use(errorHandler);

// ---- Start -----------------------------------------------------------------
async function start() {
  try {
    // Authenticate the connection
    await db.sequelize.authenticate();
    console.log('✓ Database connection established.');

    // Run pending migrations automatically
    console.log('→ Running pending migrations...');
    execSync('npx sequelize-cli db:migrate', { stdio: 'inherit' });
    console.log('✓ Migrations complete.');

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
      console.log(`Database: ${db.sequelize.config.storage || 'sqlite'}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
