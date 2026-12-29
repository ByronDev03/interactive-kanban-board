
import { EntitySchema } from 'typeorm';

export const User = new EntitySchema({
  name: 'User',
  tableName: 'users',

  columns: {
    id: {
      type: 'varchar',
      length: 36,
      primary: true,
      generated: 'uuid',
    },

    username: {
      type: 'varchar',
      length: 50,
      unique: true,
      nullable: false,
    },

    email: {
      type: 'varchar',
      length: 150,
      unique: true,
      nullable: false,
    },

    passwordHash: {
      type: 'varchar',
      length: 255,
      nullable: false,
    },

    theme: {
      type: 'enum',
      enum: ['light', 'dark'],
      default: 'light',
      nullable: false,
    },

    createdAt: {
      type: 'datetime',
      createDate: true,
    },

    updatedAt: {
      type: 'datetime',
      updateDate: true,
    },
  },

  relations: {
    tasks: {
      type: 'one-to-many',
      target: 'Task',
      inverseSide: 'user',
    },
  },
});