/**
 * MARKIR - Profile query hook
 */

import { useQuery } from '@tanstack/react-query';
import { fetchProfileByAuthId } from '../../services/profileService';
import { queryKeys } from '../../lib/queryKeys';
import type { Profile } from '../../types/supabase';

export function useProfileQuery(userId: string | undefined) {
  return useQuery<Profile, Error>({
    queryKey: queryKeys.profile(userId ?? 'anonymous'),
    queryFn: () => {
      if (!userId) {
        throw new Error('User ID required');
      }
      return fetchProfileByAuthId(userId);
    },
    enabled: Boolean(userId),
  });
}
