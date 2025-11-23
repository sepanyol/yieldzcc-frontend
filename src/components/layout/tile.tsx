import { PropsWithChildren } from 'react';

type TileProps = { className?: string; style?: any } & PropsWithChildren;

export const Tile = ({ className, children, ...props }: TileProps) => {
  return (
    <div
      className={`w-full rounded-lg border border-gray-300 bg-gray-200 p-4 dark:border-yieldz-dark-300 dark:bg-yieldz-dark-600 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
