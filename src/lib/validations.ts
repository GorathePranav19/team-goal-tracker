import { z } from "zod";
import { GoalType, GoalVisibility, TaskPriority } from "@prisma/client";

// Auth validation schemas
export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/\d/, "Password must contain at least one number"),
});

// Workspace validation schemas
export const createWorkspaceSchema = z.object({
  name: z.string().min(3, "Workspace name must be at least 3 characters"),
  slug: z
    .string()
    .min(3)
    .max(50)
    .regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  description: z.string().optional(),
});

export const inviteUserSchema = z.object({
  email: z.string().email("Invalid email address"),
  role: z.enum(["ADMIN", "TEAM_LEAD", "MEMBER", "VIEWER"]),
});

// Goal validation schemas
export const createGoalSchema = z.object({
  title: z.string().min(3, "Goal title must be at least 3 characters"),
  description: z.string().optional(),
  type: z.nativeEnum(GoalType),
  teamId: z.string().cuid(),
  ownerId: z.string().cuid(),
  quarter: z.number().min(1).max(4),
  year: z.number().min(2020).max(2100),
  visibility: z.nativeEnum(GoalVisibility).optional(),
  tags: z.array(z.string()).optional(),
  keyResults: z
    .array(
      z.object({
        title: z.string().min(3),
        targetValue: z.number().positive(),
        unit: z.string(),
      })
    )
    .optional(),
});

export const updateGoalSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "AT_RISK", "COMPLETED", "CANCELLED"]).optional(),
  progress: z.number().min(0).max(100).optional(),
  visibility: z.nativeEnum(GoalVisibility).optional(),
  tags: z.array(z.string()).optional(),
});

// Plan validation schemas
export const createPlanSchema = z.object({
  title: z.string().min(3, "Plan title must be at least 3 characters"),
  description: z.string().optional(),
  goalId: z.string().cuid(),
  ownerId: z.string().cuid(),
  month: z.number().min(1).max(12),
  year: z.number().min(2020).max(2100),
});

export const updatePlanSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "AT_RISK", "DONE"]).optional(),
  progress: z.number().min(0).max(100).optional(),
});

// Task validation schemas
export const createTaskSchema = z.object({
  title: z.string().min(3, "Task title must be at least 3 characters"),
  description: z.string().optional(),
  planId: z.string().cuid(),
  assigneeId: z.string().cuid(),
  priority: z.nativeEnum(TaskPriority).optional(),
  dueDate: z.string().datetime().optional(),
  estimatedHours: z.number().positive().optional(),
  parentTaskId: z.string().cuid().optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  status: z.enum(["TODO", "IN_PROGRESS", "BLOCKED", "DONE"]).optional(),
  priority: z.nativeEnum(TaskPriority).optional(),
  dueDate: z.string().datetime().optional(),
  estimatedHours: z.number().positive().optional(),
  actualHours: z.number().positive().optional(),
});

// Check-in validation schema
export const createCheckInSchema = z.object({
  goalId: z.string().cuid().optional(),
  planId: z.string().cuid().optional(),
  taskId: z.string().cuid().optional(),
  body: z.string().min(10, "Check-in must be at least 10 characters"),
});

// Comment validation schema
export const createCommentSchema = z.object({
  goalId: z.string().cuid().optional(),
  planId: z.string().cuid().optional(),
  taskId: z.string().cuid().optional(),
  body: z.string().min(1, "Comment cannot be empty"),
});

// Export types
export type SignInInput = z.infer<typeof signInSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type CreateWorkspaceInput = z.infer<typeof createWorkspaceSchema>;
export type CreateGoalInput = z.infer<typeof createGoalSchema>;
export type UpdateGoalInput = z.infer<typeof updateGoalSchema>;
export type CreatePlanInput = z.infer<typeof createPlanSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type CreateCheckInInput = z.infer<typeof createCheckInSchema>;
export type CreateCommentInput = z.infer<typeof createCommentSchema>;
