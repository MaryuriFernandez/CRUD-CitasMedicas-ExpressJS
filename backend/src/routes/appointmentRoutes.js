const { Router } = require('express');

function appointmentRoutes(appointmentController) {
  const router = Router();

  router.get('/', appointmentController.list);
  router.get('/:id', appointmentController.getById);
  router.post('/', appointmentController.create);
  router.put('/:id', appointmentController.update);
  router.delete('/:id', appointmentController.delete);

  return router;
}

module.exports = appointmentRoutes;
