const express = require('express');
const {
  getAllTopics,
  getTopicById,
  searchTopic
} = require('../controllers/topicController');

const router = express.Router();

router.get('/', getAllTopics);
router.get('/search/:name', searchTopic);
router.get('/:id', getTopicById);

module.exports = router;
