import { pgTable, serial, timestamp, varchar } from 'drizzle-orm/pg-core';

export const user = pgTable('user', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: '225' }).notNull(),
  email: varchar('email', { length: '225' }).notNull().unique(),
  username: varchar('username', { length: '225' }).notNull(),
  password: varchar('password', { length: '225' }).notNull(),
  role: varchar('role', { length: 50 }).notNull().default('user'),
  create_at: timestamp().defaultNow().notNull(),
  update_at: timestamp().defaultNow().notNull(),
});
