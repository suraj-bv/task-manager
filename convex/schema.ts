import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

export default defineSchema({
  tasks: defineTable({
    title: v.string(),
    completed: v.boolean(),
    createdAt: v.number(),
    userId: v.optional(v.string()),
  })
    .index('by_user', ['userId'])
    .index('by_created', ['createdAt']),
});
