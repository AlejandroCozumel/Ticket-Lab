import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

async function requireOrganizationId(ctx: { auth: { getUserIdentity: () => Promise<unknown> } }) {
  const identity = (await ctx.auth.getUserIdentity()) as
    | { orgId?: string; tokenIdentifier?: string }
    | null;

  if (!identity) {
    throw new Error("Authentication required");
  }

  if (identity.orgId) {
    return identity.orgId;
  }

  return identity.tokenIdentifier ?? "personal";
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    const organizationId = await requireOrganizationId(ctx);

    return await ctx.db
      .query("tickets")
      .withIndex("by_organization_id", (q) => q.eq("organizationId", organizationId))
      .order("desc")
      .collect();
  },
});

export const summary = query({
  args: {},
  handler: async (ctx) => {
    const organizationId = await requireOrganizationId(ctx);
    const tickets = await ctx.db
      .query("tickets")
      .withIndex("by_organization_id", (q) => q.eq("organizationId", organizationId))
      .collect();

    return {
      total: tickets.length,
      open: tickets.filter((ticket) => ticket.status === "open").length,
      pending: tickets.filter((ticket) => ticket.status === "pending").length,
      resolved: tickets.filter((ticket) => ticket.status === "resolved").length,
      highPriority: tickets.filter((ticket) => ticket.priority === "high").length,
    };
  },
});

export const create = mutation({
  args: {
    title: v.string(),
    customerName: v.string(),
    priority: v.union(v.literal("low"), v.literal("medium"), v.literal("high")),
  },
  handler: async (ctx, args) => {
    const organizationId = await requireOrganizationId(ctx);
    const title = args.title.trim();
    const customerName = args.customerName.trim();

    if (!title) {
      throw new Error("Ticket title is required");
    }

    if (!customerName) {
      throw new Error("Customer name is required");
    }

    const now = Date.now();

    return await ctx.db.insert("tickets", {
      organizationId,
      title,
      customerName,
      status: "open",
      priority: args.priority,
      createdAt: now,
      updatedAt: now,
    });
  },
});

export const updateStatus = mutation({
  args: {
    ticketId: v.id("tickets"),
    status: v.union(v.literal("open"), v.literal("pending"), v.literal("resolved")),
  },
  handler: async (ctx, args) => {
    const organizationId = await requireOrganizationId(ctx);
    const ticket = await ctx.db.get(args.ticketId);

    if (!ticket || ticket.organizationId !== organizationId) {
      throw new Error("Ticket not found");
    }

    await ctx.db.patch(args.ticketId, {
      status: args.status,
      updatedAt: Date.now(),
    });
  },
});

export const remove = mutation({
  args: {
    ticketId: v.id("tickets"),
  },
  handler: async (ctx, args) => {
    const organizationId = await requireOrganizationId(ctx);
    const ticket = await ctx.db.get(args.ticketId);

    if (!ticket || ticket.organizationId !== organizationId) {
      throw new Error("Ticket not found");
    }

    await ctx.db.delete(args.ticketId);
  },
});
