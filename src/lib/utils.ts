import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Student {
  id: number;
  name: string;
  dob: string;
  class_id: number;
  class_name?: string;
  guardian_name: string;
}

export interface Teacher {
  id: number;
  name: string;
  subject_specialty: string;
  email: string;
}

export interface Subject {
  id: number;
  name: string;
  code: string;
}

export interface Class {
  id: number;
  name: string;
  teacher_id?: number;
}

export interface Grade {
  id?: number;
  student_id: number;
  student_name: string;
  subject_id: number;
  subject_name?: string;
  ca1: number;
  ca2: number;
  exam: number;
}
