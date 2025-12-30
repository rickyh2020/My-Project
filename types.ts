
export enum AppView {
  LANDING = 'LANDING',
  CLIENT_DASHBOARD = 'CLIENT_DASHBOARD',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  STAFF = 'STAFF'
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: 'Income' | 'Expense';
  amount: number;
  status: 'Completed' | 'Pending';
}

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Unpaid' | 'Overdue';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
