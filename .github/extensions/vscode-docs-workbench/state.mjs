import { rename } from 'node:fs/promises';

const identifier = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/;

export class WorkbenchError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

export function text(value, name, maximum = 2000) {
  if (typeof value !== 'string' || !value.trim() || value.length > maximum) {
    throw new WorkbenchError(`${name} must be nonempty text (up to ${maximum} characters).`);
  }
  return value.trim();
}

export function itemKey(value) {
  if (typeof value !== 'string' || (!/^[a-z\d][a-z\d-]*\/(?!\.{1,2}:)[a-z\d_.-]+:(?:issue|pr):[1-9]\d*$/i.test(value) &&
      !(value.startsWith('media:') && identifier.test(value.slice(6))))) {
    throw new WorkbenchError('Invalid work item identity.');
  }
  return value;
}

export function milestoneName(value) {
  if (typeof value !== 'string' || !/^\d+\.\d+\.\d+$/.test(value)) {
    throw new WorkbenchError('Choose a release milestone such as 1.145.0.');
  }
  return value;
}

export async function replaceStateFile(source, target, renameFile = rename) {
  for (let attempt = 0; ; attempt++) {
    try {
      await renameFile(source, target);
      return;
    } catch (error) {
      if (!['EPERM', 'EACCES', 'EBUSY'].includes(error.code) || attempt >= 5) throw error;
      await new Promise(resolve => setTimeout(resolve, 20 * 2 ** attempt));
    }
  }
}
