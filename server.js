const express = require('express');
const topicRoutes = require('./routes/topicRoutes');
const logger = require('./middleware/logger');

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({
    message: 'Backend Blog API is running',
    endpoints: [
      'GET /api/topics',
      'GET /api/topics/:id',
      'GET /api/topics/search/:name'
    ]
  });
});

app.use('/api/topics', topicRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
