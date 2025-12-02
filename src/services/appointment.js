import Appointment from "../models/appointment.js";
import Pet from "../models/pet.js";

export const createAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.create(req.body);
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({ include: Pet });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id, {
      include: [{ model: Pet }], //we can also write as include:Pet
    });
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found!" });

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found!" });
    await appointment.update(req.body);
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByPk(req.params.id);
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found!" });
    await appointment.destroy();
    res.json({ message: "Appointment deleted Successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
