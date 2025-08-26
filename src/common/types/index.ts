import { FilterQuery, Model as MongooseModel } from 'mongoose';

export enum UserTypeeEnum {
  SUPER_ADMIN = 'SUPER_ADMIN',
  USER = 'USER',
}

export enum BasicActionsEnum {
  SET = 'SET',
  ADD = 'ADD',
  REMOVE = 'REMOVE',
}

interface DeleteResultInterface {
  acknowledged: boolean;
  deletedCount: number;
  upsertedId: any;
  upsertedCount: number;
  matchedCount: number;
}

// Define the interface for static methods (model-level methods)

/**
 * @deprecated Use Model from '/src/common/types' instead
 */
export interface CtmModel<T> extends MongooseModel<T> {
  // Static method for soft deleting a document
  softDelete: (filter: FilterQuery<T>) => Promise<T | null>;

  // Static method for soft deleting multiple documents
  softDeleteMany: (filter: FilterQuery<T>) => Promise<DeleteResultInterface>;
  // Static method for finding non-deleted documents
  findNotDeleted: () => Promise<T[]>;
}

export interface Model<T> extends MongooseModel<T> {
  // Static method for soft deleting a document
  softDelete: (filter: FilterQuery<T>) => Promise<T | null>;

  // Static method for soft deleting multiple documents
  softDeleteMany: (filter: FilterQuery<T>) => Promise<DeleteResultInterface>;
  // Static method for finding non-deleted documents
  findNotDeleted: () => Promise<T[]>;
}

export type UserTypes = keyof typeof UserTypeeEnum | UserTypeeEnum;
export type BasicActions = keyof typeof BasicActionsEnum | BasicActionsEnum;

export { Request as ExRequest } from 'express';

export interface NoticeData {
  message: string;
  severity: 'success' | 'error' | 'info' | 'warning';
}

export interface NotificationData {
  id: string;
  type?: string;
  title: string;
  content: string;
  icon?: string;
  link?: string;
}

export type EventData =
  | {
      type: 'alert';
      data: NoticeData;
    }
  | {
      type: 'notification';
      data: NotificationData;
    }
  | {
      type: string;
      data: any;
    };
