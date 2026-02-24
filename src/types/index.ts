// Type definitions for the application

import { 
  User, 
  Workspace, 
  Team, 
  QuarterlyGoal, 
  KeyResult,
  MonthlyPlan, 
  Task,
  TaskAttachment,
  WorkspaceRole,
  GoalStatus,
  GoalType,
  GoalVisibility,
  PlanStatus,
  TaskStatus,
  TaskPriority,
  NotificationType
} from "@prisma/client";

// Extended types with relations
export type UserWithRelations = User & {
  workspaceMemberships?: WorkspaceMembershipWithWorkspace[];
  ownedGoals?: QuarterlyGoal[];
  assignedTasks?: Task[];
};

export type WorkspaceMembershipWithWorkspace = {
  id: string;
  role: WorkspaceRole;
  workspace: Workspace;
};

export type QuarterlyGoalWithRelations = QuarterlyGoal & {
  team: Team;
  owner: User;
  keyResults?: KeyResult[];
  monthlyPlans?: MonthlyPlan[];
  _count?: {
    monthlyPlans: number;
    checkIns: number;
    comments: number;
  };
};

export type MonthlyPlanWithRelations = MonthlyPlan & {
  goal: QuarterlyGoal;
  owner: User;
  tasks?: Task[];
  _count?: {
    tasks: number;
  };
};

export type TaskWithRelations = Task & {
  plan: MonthlyPlan;
  assignee: User;
  subtasks?: Task[];
  parentTask?: Task;
  attachments?: TaskAttachment[];
};

// API Response types
export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export type PaginatedResponse<T> = {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
};

// Dashboard types
export type DashboardStats = {
  totalGoals: number;
  completedGoals: number;
  activeGoals: number;
  atRiskGoals: number;
  totalTasks: number;
  completedTasks: number;
  overdueTasks: number;
  tasksThisWeek: number;
  goalCompletionRate: number;
  taskCompletionRate: number;
  alignmentScore: number;
};

// AI Types
export type AIDigestData = {
  userId?: string;
  teamId?: string;
  summary: string;
  goalsAtRisk: Array<{
    id: string;
    title: string;
    progress: number;
    reason: string;
  }>;
  upcomingDeadlines: Array<{
    type: "goal" | "plan" | "task";
    id: string;
    title: string;
    dueDate: Date;
  }>;
  wins: string[];
  recommendations: string[];
};

export type AIRiskPrediction = {
  goalId: string;
  severity: "warning" | "at_risk" | "critical";
  predictedCompletion: number;
  recommendations: string[];
};

export type AITaskSuggestion = {
  taskId: string;
  suggestedOrder: number;
  reason: string;
};

// Form types
export type CreateGoalInput = {
  title: string;
  description?: string;
  type: GoalType;
  teamId: string;
  ownerId: string;
  quarter: number;
  year: number;
  visibility?: GoalVisibility;
  keyResults?: Array<{
    title: string;
    targetValue: number;
    unit: string;
  }>;
};

export type CreatePlanInput = {
  title: string;
  description?: string;
  goalId: string;
  ownerId: string;
  month: number;
  year: number;
};

export type CreateTaskInput = {
  title: string;
  description?: string;
  planId: string;
  assigneeId: string;
  priority?: TaskPriority;
  dueDate?: Date;
  estimatedHours?: number;
  parentTaskId?: string;
};

// Export Prisma enums for convenience
export {
  WorkspaceRole,
  GoalStatus,
  GoalType,
  GoalVisibility,
  PlanStatus,
  TaskStatus,
  TaskPriority,
  NotificationType,
};

// Re-export Prisma models
export type {
  User,
  Workspace,
  Team,
  QuarterlyGoal,
  KeyResult,
  MonthlyPlan,
  Task,
  TaskAttachment,
  CheckIn,
  Comment,
  Notification,
  AIDigest,
} from "@prisma/client";
