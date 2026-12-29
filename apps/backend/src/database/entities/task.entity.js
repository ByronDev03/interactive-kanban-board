
import { EntitySchema } from 'typeorm';

export const Task = new EntitySchema({
  name: 'Task',
  tableName: 'tasks',

  columns: {
    id: {
      type: 'varchar',
      length: 36,
      primary: true,
      generated: 'uuid',
    },

    title: {
      type: 'varchar',
      length: 150,
      nullable: false,
    },

    description: {
      type: 'text',
      nullable: false,
    },

    priority: {
      type: 'enum',
      enum: ['High', 'Medium', 'Low'],
      default: 'Medium',
      nullable: false,
    },

    status: {
      type: 'enum',
      enum: ['Todo', 'In Progress', 'Done'],
      default: 'Todo',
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

    deletedAt: {
      type: 'datetime',
      nullable: true,
      deleteDate: true,
    },
  },

  relations: {
    user: {
      type: 'many-to-one',
      target: 'User',
      inverseSide: 'tasks',
      joinColumn: {
        name: 'userId',
        referencedColumnName: 'id',
      },
      nullable: false,
      onDelete: 'CASCADE',
    },
  },
});