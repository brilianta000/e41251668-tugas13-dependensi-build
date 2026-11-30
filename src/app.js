const express = require('express');

function getHealthPayload() {
  return {
    status: 'ok',
    service: 'dependency-build-app'
  };
}

function createApp() {
  const app = express();

  app.get('/health', (_request, response) => {
    response.status(200).json(getHealthPayload());
  });

  return app;
}

module.exports = { createApp, getHealthPayload };
