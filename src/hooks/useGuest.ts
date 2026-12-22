import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { readGuestToken, sanitizeGuestName } from '../utils/guest';

export interface Guest {
  audience: 'single' | 'couple' | 'family';
  /** Sanitized display name — greeting only, never used for authorization */
  name: string | null;
  /** Opaque token, format-checked only; validated server-side */
  token: string | null;
}

export function useGuest(): Guest {
  const params = useSearchParams();
  return useMemo<Guest>(
    () => {
      const audience = params?.get('to');
      return {
        audience: audience === 'couple' || audience === 'family' ? audience : 'single',
        name: sanitizeGuestName(params?.get('name') ?? null),
        token: readGuestToken(params?.get('token') ?? null)
      };
    },
    [params]
  );
}
