const { Router } = require('express');

function doctorRoutes(doctorController) {
  const router = Router();

  router.get('/', doctorController.list);

  return router;
}

module.exports = doctorRoutes;
