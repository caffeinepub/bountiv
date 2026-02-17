import Principal "mo:core/Principal";
import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Nat64 "mo:core/Nat64";
import Array "mo:core/Array";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import UserApproval "user-approval/approval";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Approval system state
  let userApprovalState = UserApproval.initState(accessControlState);

  // Profile Management
  let studentProfiles = Map.empty<Principal, StudentProfile>();
  let recruiterProfiles = Map.empty<Principal, RecruiterProfile>();
  let adminProfiles = Map.empty<Principal, AdminProfile>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  type ProfileStatus = {
    #draft;
    #submitted : { timestamp : Time.Time };
    #approved : { timestamp : Time.Time };
    #rejected : {
      timestamp : Time.Time;
      reason : Text;
    };
  };

  type AccountType = {
    #student;
    #recruiter;
    #admin;
  };

  // User Profile Type
  public type UserProfile = {
    accountType : AccountType;
    name : Text;
  };

  // Profile Types
  type StudentProfile = {
    id : Principal;
    name : Text;
    bio : Text;
    college : ?Text;
    experienceLevel : ?ExperienceLevel;
    skills : [SkillCategory];
    portfolio : [PortfolioItem];
    status : ProfileStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  type RecruiterProfile = {
    id : Principal;
    name : Text;
    company : ?Text;
    createdAt : Int;
    updatedAt : Int;
  };

  type AdminProfile = {
    id : Principal;
    name : Text;
    createdAt : Int;
    updatedAt : Int;
  };

  type ExperienceLevel = {
    #beginner;
    #intermediate;
    #advanced;
  };

  type PortfolioItem = {
    title : Text;
    description : Text;
    url : Text;
    tags : [Text];
  };

  type SkillCategory = {
    category : Text;
    skills : [Skill];
  };

  type Skill = {
    id : Nat;
    name : Text;
    level : ExperienceLevel;
    endorsements : Nat;
  };

  // Required profile functions for frontend
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // PROFILE MANAGEMENT
  public shared ({ caller }) func createOrUpdateStudentProfile(
    name : Text,
    bio : Text,
    college : ?Text,
    experienceLevel : ?ExperienceLevel,
    skills : [SkillCategory],
    portfolio : [PortfolioItem],
  ) : async () {
    if (not UserApproval.isApproved(userApprovalState, caller)) {
      Runtime.trap("Unauthorized: Only approved users can create profiles");
    };

    let currentTime = Time.now();
    let existingProfile = studentProfiles.get(caller);

    let profile : StudentProfile = {
      id = caller;
      name;
      bio;
      college;
      experienceLevel;
      skills;
      portfolio;
      status = switch (existingProfile) {
        case (null) { #draft };
        case (?existing) { existing.status };
      };
      createdAt = switch (existingProfile) {
        case (null) { currentTime };
        case (?existing) { existing.createdAt };
      };
      updatedAt = currentTime;
    };

    studentProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitProfileForApproval() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit profiles");
    };

    switch (studentProfiles.get(caller)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) {
        if (profile.id != caller) {
          Runtime.trap("Unauthorized: Can only submit your own profile");
        };

        let updatedProfile = {
          profile with
          status = #submitted({ timestamp = Time.now() });
          updatedAt = Time.now();
        };
        studentProfiles.add(caller, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func approveStudentProfile(studentId : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can approve profiles");
    };

    switch (studentProfiles.get(studentId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) {
        let updatedProfile = {
          profile with
          status = #approved({ timestamp = Time.now() });
          updatedAt = Time.now();
        };
        studentProfiles.add(studentId, updatedProfile);
      };
    };
  };

  public shared ({ caller }) func rejectStudentProfile(studentId : Principal, reason : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can reject profiles");
    };

    switch (studentProfiles.get(studentId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) {
        let updatedProfile = {
          profile with
          status = #rejected({ timestamp = Time.now(); reason });
          updatedAt = Time.now();
        };
        studentProfiles.add(studentId, updatedProfile);
      };
    };
  };

  // CRUD OPERATIONS
  public query ({ caller }) func getStudentProfile(studentId : Principal) : async StudentProfile {
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isOwner = caller == studentId;

    switch (studentProfiles.get(studentId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) {
        if (isOwner or isAdmin) {
          return profile;
        };

        switch (profile.status) {
          case (#approved(_)) { profile };
          case (_) { Runtime.trap("Unauthorized: Profile not approved") };
        };
      };
    };
  };

  public query ({ caller }) func getRecruiterProfile(recruiterId : Principal) : async RecruiterProfile {
    if (caller != recruiterId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };

    switch (recruiterProfiles.get(recruiterId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) { profile };
    };
  };

  public query ({ caller }) func getAdminProfile(adminId : Principal) : async AdminProfile {
    if (caller != adminId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };

    switch (adminProfiles.get(adminId)) {
      case (null) { Runtime.trap("Profile not found") };
      case (?profile) { profile };
    };
  };

  public shared ({ caller }) func createOrUpdateRecruiterProfile(
    name : Text,
    company : ?Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };

    let currentTime = Time.now();
    let existingProfile = recruiterProfiles.get(caller);

    let profile : RecruiterProfile = {
      id = caller;
      name;
      company;
      createdAt = switch (existingProfile) {
        case (null) { currentTime };
        case (?existing) { existing.createdAt };
      };
      updatedAt = currentTime;
    };

    recruiterProfiles.add(caller, profile);
  };

  public shared ({ caller }) func createOrUpdateAdminProfile(
    name : Text,
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create admin profiles");
    };

    let currentTime = Time.now();
    let existingProfile = adminProfiles.get(caller);

    let profile : AdminProfile = {
      id = caller;
      name;
      createdAt = switch (existingProfile) {
        case (null) { currentTime };
        case (?existing) { existing.createdAt };
      };
      updatedAt = currentTime;
    };

    adminProfiles.add(caller, profile);
  };

  // Utility Functions for Search
  func profileMatchesSearch(profile : StudentProfile, searchText : Text) : Bool {
    let lowerSearch = searchText.toLower();
    let nameMatch = profile.name.toLower().contains(#text lowerSearch);
    let bioMatch = profile.bio.toLower().contains(#text lowerSearch);
    let skillMatch = profile.skills.any(
      func(skillCategory : SkillCategory) : Bool {
        skillCategory.category.toLower().contains(#text lowerSearch);
      }
    );
    nameMatch or bioMatch or skillMatch;
  };

  func isProfileApproved(profile : StudentProfile) : Bool {
    switch (profile.status) {
      case (#approved(_)) { true };
      case (_) { false };
    };
  };

  public query ({ caller }) func searchStudentProfiles(searchText : Text) : async [StudentProfile] {
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    let allProfiles = studentProfiles.values().toArray();

    let filteredProfiles = allProfiles.filter(
      func(profile : StudentProfile) : Bool {
        let matchesSearch = if (searchText == "") { true } else {
          profileMatchesSearch(profile, searchText);
        };
        let canView = isAdmin or isProfileApproved(profile) or profile.id == caller;
        matchesSearch and canView;
      }
    );

    filteredProfiles;
  };

  public query ({ caller }) func listAllStudentProfiles() : async [StudentProfile] {
    let isAdmin = AccessControl.isAdmin(accessControlState, caller);

    let allProfiles = studentProfiles.values().toArray();

    if (isAdmin) {
      return allProfiles;
    };

    allProfiles.filter(
      func(profile : StudentProfile) : Bool {
        isProfileApproved(profile) or profile.id == caller;
      }
    );
  };

  public query ({ caller }) func getPendingApprovals() : async [StudentProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view pending approvals");
    };

    studentProfiles.values().toArray().filter(
      func(profile : StudentProfile) : Bool {
        switch (profile.status) {
          case (#submitted(_)) { true };
          case (_) { false };
        };
      }
    );
  };

  // Approval System Functions
  public query ({ caller }) func isCallerApproved() : async Bool {
    UserApproval.isApproved(userApprovalState, caller);
  };

  public shared ({ caller }) func requestApproval() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can request approval");
    };
    UserApproval.requestApproval(userApprovalState, caller);
  };

  public shared ({ caller }) func setApproval(user : Principal, status : UserApproval.ApprovalStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can set approval status");
    };
    UserApproval.setApproval(userApprovalState, user, status);
  };

  public query ({ caller }) func listApprovals() : async [UserApproval.UserApprovalInfo] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all approvals");
    };
    UserApproval.listApprovals(userApprovalState);
  };
};
