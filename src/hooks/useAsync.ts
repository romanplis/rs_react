import { useEffect, useState } from 'react';

type Loader<T> = (signal: AbortSignal) => Promise<T>;

type Settled<T> = { status: 'success'; data: T } | { status: 'error'; message: string };

export type AsyncState<T> = { status: 'loading' } | Settled<T>;

export function useAsync<T>(load: Loader<T>): AsyncState<T> {
  const [settled, setSettled] = useState<{
    load: Loader<T>;
    state: Settled<T>;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      let state: Settled<T>;
      try {
        state = { status: 'success', data: await load(controller.signal) };
      } catch (error) {
        state = {
          status: 'error',
          message: error instanceof Error ? error.message : 'Something went wrong',
        };
      }

      if (!controller.signal.aborted) {
        setSettled({ load, state });
      }
    }

    void run();
    return () => controller.abort();
  }, [load]);

  return settled?.load === load ? settled.state : { status: 'loading' };
}
