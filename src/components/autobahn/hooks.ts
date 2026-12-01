import { useEffect, useState } from "react";
import { fetchIncidents, fetchRoads } from "./api";
import type { Incident, IncidentKind } from "./types";

type State<T> =
  | { status: "loading" }
  | { status: "error"; error: Error }
  | { status: "success"; data: T };

function useAsync<T>(load: (signal: AbortSignal) => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<State<T>>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });

    load(controller.signal)
      .then((data) => setState({ status: "success", data }))
      .catch((error: Error) => {
        if (error.name !== "AbortError") setState({ status: "error", error });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}

export const useRoads = () => useAsync(fetchRoads, []);

export const useIncidents = (roadId: string | null, kind: IncidentKind) =>
  useAsync<Incident[]>(
    (signal) => (roadId ? fetchIncidents(roadId, kind, signal) : Promise.resolve([])),
    [roadId, kind],
  );