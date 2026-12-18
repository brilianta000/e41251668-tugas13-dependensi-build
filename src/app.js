const express = require('express');

function getRootPayload() {
  return {
    message: 'Aplikasi Standar Pengelolaan Dependensi dan Build berjalan normal',
    service: 'e41251668-tugas13-dependensi-build',
    version: '1.0.0'
  };
}

function getHealthPayload() {
  return {
    status: 'ok',
    service: 'e41251668-tugas13-dependensi-build'
  };
}

function createApp() {
  const app = express();

  app.get('/', (_request, response) => {
    response.status(200).json(getRootPayload());
  });

  app.get('/health', (_request, response) => {
    response.status(200).json(getHealthPayload());
  });

  return app;
}

module.exports = { createApp, getRootPayload, getHealthPayload };
