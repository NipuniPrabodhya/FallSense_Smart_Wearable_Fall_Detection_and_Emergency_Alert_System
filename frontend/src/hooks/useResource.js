import { useCallback, useEffect, useState } from "react";
import { subscribeToEvent } from "../services/socket";

const NO_EVENTS = [];

// Read existing data on mount, refresh on events, and recover missed events by polling.
export default function useResource(
  loader,
  { events = NO_EVENTS, interval = 0, enabled = true } = {}
) {
  const [result, setResult] = useState({
    data: null,
    error: "",
    updatedAt: null,
  });
  const [revision, setRevision] = useState(0);

  const refresh = useCallback(() => {
    setRevision((previous) => previous + 1);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let active = true;
    let pending = false;
    let requested = false;

    async function load() {
      if (!active) return;

      if (pending) {
        requested = true;
        return;
      }

      pending = true;

      try {
        const data = await loader();

        if (active) {
          setResult({
            data,
            error: "",
            updatedAt: new Date(),
          });
        }
      } catch (error) {
        if (active) {
          setResult((previous) => ({
            ...previous,
            error: error.message,
          }));
        }
      } finally {
        pending = false;

        if (active && requested) {
          requested = false;
          load();
        }
      }
    }

    load();

    const subscriptions = [...new Set([...events, "connect"])].map(
      (event) => subscribeToEvent(event, load)
    );

    const timer = interval > 0 ? setInterval(load, interval) : null;

    return () => {
      active = false;
      if (timer !== null) clearInterval(timer);
      subscriptions.forEach((unsubscribe) => unsubscribe());
    };
  }, [loader, events, interval, enabled, revision]);

  return {
    ...result,
    loading: result.data === null && !result.error,
    refresh,
  };
}
