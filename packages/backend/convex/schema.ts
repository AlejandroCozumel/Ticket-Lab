import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  tickets: defineTable({
    organizationId: v.string(),
    title: v.string(),
    customerName: v.string(),
    status: v.union(v.literal("open"), v.literal("pending"), v.literal("resolved")),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_organization_id", ["organizationId"])
    .index("by_organization_id_and_status", ["organizationId", "status"])
    .index("by_organization_id_and_priority", ["organizationId", "priority"]),

  organizationSettings: defineTable({
    organizationId: v.string(),
    workspaceName: v.string(),
  }).index("by_organization_id", ["organizationId"]),
});
