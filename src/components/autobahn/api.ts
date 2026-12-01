import type {
  IncidentKind,
  IncidentResponse,
  Incident,
  RoadsResponse,
} from "./types";

const BASE = "https://verkehr.autobahn.de/o/autobahn";

async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${BASE}${path}`, { signal });
  if (!res.ok) throw new Error(`Autobahn API error: ${res.status}`);
  return res.json() as Promise<T>;
}

export async function fetchRoads(signal?: AbortSignal) {
  const data = await getJson<RoadsResponse>("/", signal);
  return data.roads;
}

export async function fetchIncidents(
  roadId: string,
  kind: IncidentKind,
  signal?: AbortSignal,
): Promise<Incident[]> {
  const data = await getJson<IncidentResponse>(
    `/${encodeURIComponent(roadId)}/services/${kind}`,
    signal,
  );
  return data[kind] ?? [];
}