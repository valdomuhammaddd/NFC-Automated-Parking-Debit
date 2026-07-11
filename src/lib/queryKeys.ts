/**
 * MARKIR - React Query key factory
 */

export const queryKeys = {
  all: ['markir'] as const,
  profile: (userId: string) => [...queryKeys.all, 'profile', userId] as const,
  promotions: () => [...queryKeys.all, 'promotions'] as const,
  transactions: (userId: string) => [...queryKeys.all, 'transactions', userId] as const,
  adminDashboard: (petugasId: string) => [...queryKeys.all, 'admin-dashboard', petugasId] as const,
  appConfig: () => [...queryKeys.all, 'app-config'] as const,
};
