export type UserRole = "user" | "admin";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  accountStatus: "active" | "suspended";
}

export interface TrainingItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  summary: string;
}