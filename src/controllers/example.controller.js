const { exampleService } = require('../services/example.service');

const exampleController = {
  async getAll(req, res, next) {
    try {
      const items = await exampleService.listExamples();
      res.json({ items });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = { exampleController };
