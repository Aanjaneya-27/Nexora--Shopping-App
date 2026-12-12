import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="bg-light-surface rounded border border-light-outline-variant p-4 flex flex-col gap-3 animate-pulse">
      <div className="aspect-square w-full bg-light-surface-container rounded" />
      <div className="h-4 bg-light-surface-container rounded w-4/5" />
      <div className="h-3.5 bg-light-surface-container rounded w-1/3" />
      <div className="h-5 bg-light-surface-container rounded w-2/3 mt-2" />
    </div>
  );
}
