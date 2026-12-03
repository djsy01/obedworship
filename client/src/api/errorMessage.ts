import { isAxiosError } from "axios";

export function errorMessage(error: unknown): string | undefined {
  return isAxiosError<{ message?: string }>(error) ? error.response?.data?.message : undefined;
}
