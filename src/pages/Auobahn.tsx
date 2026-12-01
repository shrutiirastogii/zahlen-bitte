import { useState } from "react";
import { useIncidents, useRoads } from "../components/autobahn/hooks";

export default function Autobahn() {
  const [road, setRoad] = useState<string | null>("A1");
  const roads = useRoads();
  const works = useIncidents(road, "roadworks");

  if (roads.status === "loading") return <p>Loading roads…</p>;
  if (roads.status === "error") return <p>Could not load roads.</p>;

  return (
    <main className="visualization-page">
      <header className="visualization-page__header">
        <h1 className="visualization-page__title">
          Where is the Autobahn having a bad day?
        </h1>

        <p className="visualization-page__description">
          Current roadworks, closures and warnings on German motorways, from the
          Autobahn GmbH API.
        </p>
      </header>
      <select value={road ?? ""} onChange={(e) => setRoad(e.target.value)}>
        {roads.data.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>

      {works.status === "loading" && <p>Loading roadworks…</p>}
      {works.status === "error" && <p>Could not load roadworks.</p>}
      {works.status === "success" && (
        <p>
          {works.data.length} roadworks on {road}.
        </p>
      )}
      {works.status === "success" &&
        (() => {
          const items = works.data;
          const active = items.filter((w) => !w.future);
          const blocked = active.filter((w) => w.isBlocked === "true");

          return (
            <p>
              {active.length} current roadworks on {road} ({items.length} total
              listed, {blocked.length} fully blocked).
            </p>
          );
        })()}
    </main>
  );
}
