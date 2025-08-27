const path = require('path');

function loadConfig() {
  const env = process.env.NODE_ENV || 'development';
  const port = parseInt(process.env.PORT || '3000', 10);
  return {
    env,
    port,
    isProduction: env === 'production',
    isTest: env === 'test',
    rootDir: process.cwd(),
    publicDir: path.join(process.cwd(), 'public'),
  };
}

module.exports = { loadConfig };
