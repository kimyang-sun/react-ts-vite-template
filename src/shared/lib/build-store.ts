import { create, type StateCreator } from 'zustand';
import { devtools } from 'zustand/middleware';

type StoreProps<T> = {
  name: string;
  initializer: StateCreator<T>;
};

export const buildStore = <T>(props: StoreProps<T>) =>
  create<T>()(
    devtools(props.initializer, {
      name: props.name,
      enabled: import.meta.env.DEV,
    }),
  );
