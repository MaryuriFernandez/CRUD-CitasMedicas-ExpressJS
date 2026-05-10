function corsMiddleware(_request, response, next) {
  response.header('Access-Control-Allow-Origin', '*');
  response.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  response.header('Access-Control-Allow-Headers', 'Content-Type');

  if (_request.method === 'OPTIONS') {
    return response.sendStatus(204);
  }

  return next();
}

module.exports = corsMiddleware;
