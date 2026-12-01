export type RoadsResponse = { roads: string[] };

export type Incident = {
  identifier: string;
  title: string;
  subtitle: string;
  display_type: string;
  isBlocked: string;
  future: boolean;
  startTimestamp?: string;
  coordinate: { lat: number; long: number };
  description: string[];
  impact: {
    lower?: string;
    upper?: string;
    symbols: string[];
  };
  geometry?: {
    type: "LineString";
    coordinates: [number, number][];
  };
};

export type IncidentKind = "roadworks" | "closure" | "warning";

export type IncidentResponse = Partial<Record<IncidentKind, Incident[]>>;