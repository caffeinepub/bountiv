import { useInternetIdentity } from './useInternetIdentity';
import { useGetCallerUserProfile, useIsCallerAdmin, useIsCallerApproved } from './useQueries';

export function useCurrentUser() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: isApproved, isLoading: approvalLoading } = useIsCallerApproved();

  const isAuthenticated = !!identity;
  const isOnboarded = isAuthenticated && userProfile !== null;

  return {
    identity,
    userProfile,
    isAuthenticated,
    isOnboarded,
    isAdmin: isAdmin || false,
    isApproved: isApproved || false,
    isLoading: profileLoading || adminLoading || approvalLoading,
    isFetched,
  };
}
