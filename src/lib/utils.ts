import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function can(user: User, action: string) {
  //return !user.permissions.includes(action);
  if (!user.permissions.includes(action)) {
    return false;
  }
  return true;
}