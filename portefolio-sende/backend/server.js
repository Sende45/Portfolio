const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projects');
const uploadRoutes = require('./routes/upload');

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// Connexion MongoDB (réutilisée entre les requêtes sur Vercel)
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('⚠️ Erreur MongoDB:', err.message);
    res.status(500).json({ message: 'Erreur de connexion à la base de données' });
  }
});

// Routes
app.use('/api/projects', projectRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/', (req, res) => res.json({ status: 'ok' }));

// Lancement local uniquement (sur Vercel, l'app est exportée)
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🔥 Serveur opérationnel sur http://localhost:${PORT}`);
  });
}

module.exports = app;