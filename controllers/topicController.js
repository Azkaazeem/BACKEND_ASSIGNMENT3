const topics = require('../models/topicsModel');

const getAllTopics = (req, res) => {
  res.status(200).json({
    success: true,
    count: topics.length,
    data: topics
  });
};

const getTopicById = (req, res) => {
  const id = Number(req.params.id);
  const topic = topics.find((item) => item.id === id);

  if (!topic) {
    return res.status(404).json({
      success: false,
      message: 'Topic not found'
    });
  }

  return res.status(200).json({
    success: true,
    data: topic
  });
};

const searchTopic = (req, res) => {
  const name = req.params.name.toLowerCase();
  const results = topics.filter((topic) =>
    topic.title.toLowerCase().includes(name)
  );

  if (results.length === 0) {
    return res.status(404).json({
      success: false,
      message: 'No topic found with this title'
    });
  }

  return res.status(200).json({
    success: true,
    count: results.length,
    data: results
  });
};

module.exports = {
  getAllTopics,
  getTopicById,
  searchTopic
};
