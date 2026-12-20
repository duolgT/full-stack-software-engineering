import { ConflictException, NotFoundException } from '@nestjs/common';

export async function write<T>(operation: () => Promise<T>, conflict: string) {
  try {
    return await operation();
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 11000) {
      throw new ConflictException(conflict);
    }
    throw error;
  }
}

export function required<T>(result: T, entity: string): NonNullable<T> {
  if (!result) throw new NotFoundException(entity + ' not found');
  return result;
}
