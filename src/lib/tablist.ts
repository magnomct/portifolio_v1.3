import type { KeyboardEvent } from 'react';

export function handleTablistKeyDown<T extends string>(
  event: KeyboardEvent<HTMLButtonElement>,
  ids: readonly T[],
  currentId: T,
  onSelect: (id: T) => void,
  idPrefix: string
) {
  const index = ids.indexOf(currentId);
  if (index === -1) return;

  let nextIndex: number | null = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (index + 1) % ids.length;
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (index - 1 + ids.length) % ids.length;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = ids.length - 1;
  }

  if (nextIndex !== null) {
    event.preventDefault();
    const nextId = ids[nextIndex];
    onSelect(nextId);
    const nextEl = document.getElementById(`${idPrefix}${nextId}`);
    nextEl?.focus();
  }
}
