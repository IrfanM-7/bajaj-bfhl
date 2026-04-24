const { processHierarchy } = require('../services/hierarchyService');

async function handleBfhl(req, res) {
  try {
    const { data } = req.body;

    if (!data) {
      return res.status(400).json({ error: 'Missing "data" field in request body' });
    }

    if (!Array.isArray(data)) {
      return res.status(400).json({ error: '"data" must be an array' });
    }

    const result = processHierarchy(data);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = { handleBfhl };
