const express = require('express');
const { exampleRouter } = require('./example.routes');

const apiRouter = express.Router();
apiRouter.use('/example', exampleRouter);

module.exports = { apiRouter };
