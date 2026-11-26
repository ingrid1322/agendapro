import { Request, Response } from 'express';
import {
  getAllServices,
  createService,
  createAppointment,
  getAllAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from '../services/agendaService';

export async function listServices(req: Request, res: Response) {
  try {
    const services = await getAllServices();
    return res.json(services);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar serviços.' });
  }
}

export async function addService(req: Request, res: Response) {
  try {
    const { name, price, duration } = req.body;
    if (!name || !price || !duration) {
      return res.status(400).json({ error: 'Preencha nome, preço e duração.' });
    }
    const service = await createService(name, Number(price), Number(duration));
    return res.status(201).json(service);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao cadastrar serviço.' });
  }
}

export async function bookAppointment(req: Request, res: Response) {
  try {
    const { clientName, clientPhone, date, time, serviceId } = req.body;

    if (!clientName || !clientPhone || !date || !time || !serviceId) {
      return res.status(400).json({ error: 'Todos os campos são obrigatórios.' });
    }

    const appointment = await createAppointment({
      clientName,
      clientPhone,
      date,
      time,
      serviceId: Number(serviceId),
    });

    return res.status(201).json(appointment);
  } catch (error: any) {
    if (error.message === 'TIME_SLOT_UNAVAILABLE') {
      return res.status(409).json({
        error: 'Este horário já está reservado! Escolha outro horário ou data.',
      });
    }
    return res.status(500).json({ error: 'Erro ao realizar agendamento.' });
  }
}

export async function listAppointments(req: Request, res: Response) {
  try {
    const appointments = await getAllAppointments();
    return res.json(appointments);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao listar agendamentos.' });
  }
}

export async function changeStatus(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;
    const updated = await updateAppointmentStatus(id, status);
    return res.json(updated);
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar status.' });
  }
}

export async function removeAppointment(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await deleteAppointment(id);
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir agendamento.' });
  }
}