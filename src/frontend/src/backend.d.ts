import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export type ProfileStatus = {
    __kind__: "submitted";
    submitted: {
        timestamp: Time;
    };
} | {
    __kind__: "approved";
    approved: {
        timestamp: Time;
    };
} | {
    __kind__: "rejected";
    rejected: {
        timestamp: Time;
        reason: string;
    };
} | {
    __kind__: "draft";
    draft: null;
};
export interface UserApprovalInfo {
    status: ApprovalStatus;
    principal: Principal;
}
export interface StudentProfile {
    id: Principal;
    bio: string;
    portfolio: Array<PortfolioItem>;
    status: ProfileStatus;
    experienceLevel?: ExperienceLevel;
    name: string;
    createdAt: bigint;
    updatedAt: bigint;
    skills: Array<SkillCategory>;
    college?: string;
}
export interface RecruiterProfile {
    id: Principal;
    name: string;
    createdAt: bigint;
    updatedAt: bigint;
    company?: string;
}
export interface Skill {
    id: bigint;
    name: string;
    endorsements: bigint;
    level: ExperienceLevel;
}
export interface PortfolioItem {
    url: string;
    title: string;
    tags: Array<string>;
    description: string;
}
export interface AdminProfile {
    id: Principal;
    name: string;
    createdAt: bigint;
    updatedAt: bigint;
}
export interface SkillCategory {
    category: string;
    skills: Array<Skill>;
}
export interface UserProfile {
    name: string;
    accountType: AccountType;
}
export enum AccountType {
    admin = "admin",
    student = "student",
    recruiter = "recruiter"
}
export enum ApprovalStatus {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export enum ExperienceLevel {
    intermediate = "intermediate",
    beginner = "beginner",
    advanced = "advanced"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    approveStudentProfile(studentId: Principal): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrUpdateAdminProfile(name: string): Promise<void>;
    createOrUpdateRecruiterProfile(name: string, company: string | null): Promise<void>;
    createOrUpdateStudentProfile(name: string, bio: string, college: string | null, experienceLevel: ExperienceLevel | null, skills: Array<SkillCategory>, portfolio: Array<PortfolioItem>): Promise<void>;
    getAdminProfile(adminId: Principal): Promise<AdminProfile>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getPendingApprovals(): Promise<Array<StudentProfile>>;
    getRecruiterProfile(recruiterId: Principal): Promise<RecruiterProfile>;
    getStudentProfile(studentId: Principal): Promise<StudentProfile>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    isCallerApproved(): Promise<boolean>;
    listAllStudentProfiles(): Promise<Array<StudentProfile>>;
    listApprovals(): Promise<Array<UserApprovalInfo>>;
    rejectStudentProfile(studentId: Principal, reason: string): Promise<void>;
    requestApproval(): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    searchStudentProfiles(searchText: string): Promise<Array<StudentProfile>>;
    setApproval(user: Principal, status: ApprovalStatus): Promise<void>;
    submitProfileForApproval(): Promise<void>;
}
