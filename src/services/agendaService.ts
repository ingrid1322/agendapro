import prisma from '../config/prisma';

export async function getAllServices() {
  const services = await prisma.service.findMany({
    orderBy: { name: 'asc' },
  });

  if (services.length === 0) {
    await prisma.service.createMany({
      data: [
        { name: 'Corte Feminino', price: 80.0, duration: 60 },
        { name: 'Escova Modelada', price: 55.0, duration: 45 },
        { name: 'Manicure e Pedicure', price: 65.0, duration: 60 },
      ],
    });
    return await prisma.service.findMany({ orderBy: { name: 'asc' } });
  }

  return services;
}

export async function createService(name: string, price: number, duration: number) {
  return await prisma.service.create({
    data: { name, price, duration },
  });
}

export async function createAppointment(data: {
  clientName: string;
  clientPhone: string;
  date: string;
  time: string;
  serviceId: number;
}) {
  const conflict = await prisma.appointment.findFirst({
    where: {
      date: data.date,
      time: data.time,
      status: { not: 'Cancelado' },
    },
  });

  if (conflict) {
    throw new Error('TIME_SLOT_UNAVAILABLE');
  }

  return await prisma.appointment.create({
    data,
    include: { service: true },
  });
}

export async function getAllAppointments() {
  return await prisma.appointment.findMany({
    include: { service: true },
    orderBy: [{ date: 'asc' }, { time: 'asc' }],
  });
}

export async function updateAppointmentStatus(id: number, status: string) {
  return await prisma.appointment.update({
    where: { id },
    data: { status },
    include: { service: true },
  });
}

export async function deleteAppointment(id: number) {
  return await prisma.appointment.delete({
    where: { id },
  });
}