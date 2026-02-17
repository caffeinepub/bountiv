import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { StudentProfile, UserProfile, AccountType, ExperienceLevel, SkillCategory, PortfolioItem, UserApprovalInfo, ApprovalStatus } from '../backend';
import { Principal } from '@dfinity/principal';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useIsCallerApproved() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerApproved'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerApproved();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useRequestApproval() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.requestApproval();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['isCallerApproved'] });
    },
  });
}

export function useGetStudentProfile(principalId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<StudentProfile>({
    queryKey: ['studentProfile', principalId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getStudentProfile(Principal.fromText(principalId));
    },
    enabled: !!actor && !actorFetching && !!principalId,
  });
}

export function useCreateOrUpdateStudentProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      bio: string;
      college: string | null;
      experienceLevel: ExperienceLevel | null;
      skills: SkillCategory[];
      portfolio: PortfolioItem[];
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createOrUpdateStudentProfile(
        data.name,
        data.bio,
        data.college,
        data.experienceLevel,
        data.skills,
        data.portfolio
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
      queryClient.invalidateQueries({ queryKey: ['allStudentProfiles'] });
    },
  });
}

export function useSubmitProfileForApproval() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitProfileForApproval();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
    },
  });
}

export function useListAllStudentProfiles() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<StudentProfile[]>({
    queryKey: ['allStudentProfiles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllStudentProfiles();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSearchStudentProfiles(searchText: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<StudentProfile[]>({
    queryKey: ['searchStudentProfiles', searchText],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchStudentProfiles(searchText);
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetPendingApprovals() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<StudentProfile[]>({
    queryKey: ['pendingApprovals'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPendingApprovals();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useApproveStudentProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (studentId: Principal) => {
      if (!actor) throw new Error('Actor not available');
      return actor.approveStudentProfile(studentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pendingApprovals'] });
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
      queryClient.invalidateQueries({ queryKey: ['allStudentProfiles'] });
    },
  });
}

export function useRejectStudentProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ studentId, reason }: { studentId: Principal; reason: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.rejectStudentProfile(studentId, reason);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pendingApprovals'] });
      queryClient.invalidateQueries({ queryKey: ['studentProfile'] });
    },
  });
}

export function useListApprovals() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UserApprovalInfo[]>({
    queryKey: ['userApprovals'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listApprovals();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSetApproval() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ user, status }: { user: Principal; status: ApprovalStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.setApproval(user, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userApprovals'] });
    },
  });
}
