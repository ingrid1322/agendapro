import { Router } from 'express';
import {
  listServices,
  addService,
  bookAppointment,
  listAppointments,
  changeStatus,
  removeAppointment,
} from '../controllers/agendaController';

const router = Router();

router.get('/api/services', listServices);
router.post('/api/services', addService);

router.get('/api/appointments', listAppointments);
router.post('/api/appointments', bookAppointment);
router.patch('/api/appointments/:id/status', changeStatus);
router.delete('/api/appointments/:id', removeAppointment);

export default router;