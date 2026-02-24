// API route handlers structure
// This file demonstrates the API route organization

/**
 * API Routes Structure:
 * 
 * /api/v1/
 *   auth/
 *     - signup (POST)
 *     - login (POST) - handled by NextAuth
 *     - logout (POST) - handled by NextAuth
 *     - refresh (POST) - handled by NextAuth
 *     - me (GET)
 * 
 *   workspaces/
 *     - / (GET, POST)
 *     - /:id (GET, PUT, DELETE)
 *     - /:id/invite (POST)
 *     - /:id/members (GET)
 * 
 *   teams/
 *     - / (GET, POST)
 *     - /:id (GET, PUT, DELETE)
 *     - /:id/members (GET)
 * 
 *   goals/
 *     - / (GET, POST)
 *     - /:id (GET, PUT, DELETE)
 *     - /:id/checkin (POST)
 *     - /:id/progress (GET)
 *     - /:id/comments (GET, POST)
 * 
 *   plans/
 *     - / (GET, POST)
 *     - /:id (GET, PUT, DELETE)
 *     - /:id/checkin (POST)
 *     - /:id/tasks (GET)
 *     - /:id/comments (GET, POST)
 * 
 *   tasks/
 *     - / (GET, POST)
 *     - /:id (GET, PUT, DELETE)
 *     - /bulk (POST)
 *     - /my (GET)
 *     - /:id/comments (GET, POST)
 * 
 *   ai/
 *     - /digest/generate (POST)
 *     - /digest/:userId (GET)
 *     - /suggest-goal (POST)
 *     - /risk-check/:goalId (POST)
 *     - /prioritize-tasks (POST)
 * 
 *   reports/
 *     - /goal-completion (GET)
 *     - /task-throughput (GET)
 *     - /alignment-score (GET)
 *     - /retrospective/:quarter (GET)
 * 
 *   notifications/
 *     - / (GET)
 *     - /:id/read (PATCH)
 *     - /read-all (PATCH)
 *     - /preferences (GET, PUT)
 */

export const API_ROUTES = {
  AUTH: {
    SIGNUP: '/api/auth/signup',
    ME: '/api/v1/auth/me',
  },
  WORKSPACES: {
    LIST: '/api/v1/workspaces',
    DETAIL: (id: string) => `/api/v1/workspaces/${id}`,
    INVITE: (id: string) => `/api/v1/workspaces/${id}/invite`,
  },
  TEAMS: {
    LIST: '/api/v1/teams',
    DETAIL: (id: string) => `/api/v1/teams/${id}`,
  },
  GOALS: {
    LIST: '/api/v1/goals',
    DETAIL: (id: string) => `/api/v1/goals/${id}`,
    CHECKIN: (id: string) => `/api/v1/goals/${id}/checkin`,
  },
  PLANS: {
    LIST: '/api/v1/plans',
    DETAIL: (id: string) => `/api/v1/plans/${id}`,
  },
  TASKS: {
    LIST: '/api/v1/tasks',
    MY: '/api/v1/tasks/my',
    DETAIL: (id: string) => `/api/v1/tasks/${id}`,
  },
  AI: {
    GENERATE_DIGEST: '/api/v1/ai/digest/generate',
    SUGGEST_GOAL: '/api/v1/ai/suggest-goal',
    RISK_CHECK: (goalId: string) => `/api/v1/ai/risk-check/${goalId}`,
  },
} as const;

export default API_ROUTES;
