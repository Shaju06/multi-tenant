import { Request } from 'express';

export interface AuthUser {
  userId: string;
  tenantId: string;
}

export interface CustomRequest extends Request {
  user?: AuthUser;
}
