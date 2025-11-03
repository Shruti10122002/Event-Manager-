import { Response, Request } from 'express';
import Event from '../models/Event';
import { z } from 'zod';
import { CreateEventRequest, UpdateEventRequest } from '../types';
import { handleError } from '../utils/errorHandler';

const eventSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10),
  date: z.string().datetime(),
  location: z.string().min(3)
});

// CREATE
export const createEvent = async (req: CreateEventRequest, res: Response) => {
  try {
    const parsed = eventSchema.parse(req.body);
    const event = new Event(parsed);
    await event.save();
    res.status(201).json({ success: true, data: event });
  } catch (error) {
    handleError(res, error, 'Failed to create event');
  }
};

// READ ALL
export const getEvents = async (req: Request, res: Response) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json({ success: true, count: events.length, data: events });
  } catch (error) {
    handleError(res, error);
  }
};

// READ ONE
export const getEventById = async (req: Request, res: Response) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, data: event });
  } catch (error) {
    handleError(res, error);
  }
};

// UPDATE
export const updateEvent = async (req: UpdateEventRequest, res: Response) => {
  try {
    const parsed = eventSchema.partial().parse(req.body);
    const event = await Event.findByIdAndUpdate(req.params.id, parsed, { new: true });
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, data: event });
  } catch (error) {
    handleError(res, error, 'Failed to update event');
  }
};

// DELETE
export const deleteEvent = async (req: Request, res: Response) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: 'Event not found' });
    res.json({ success: true, message: 'Event deleted' });
  } catch (error) {
    handleError(res, error);
  }
};