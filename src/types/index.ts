import { Request } from 'express';

export interface CreateEventRequest extends Request {
  body: {
    title: string;
    description: string;
    date: string;
    location: string;
  };
}

export interface UpdateEventRequest extends Request {
  body: Partial<CreateEventRequest['body']>;
}