import { safetry, type SafeTryResult } from "./safe-try.ts";

export type TryParseSchema<T> = {
  parse: ((input: unknown) => T) | ((input: any) => T) | ((input: unknown, ...args: unknown[]) => T);
};

export function tryparse<T>(schema: TryParseSchema<T>, input: unknown, ...args: unknown[]): SafeTryResult<T> {
  const result = safetry(() => schema.parse(input, ...args));
  return result;
}
