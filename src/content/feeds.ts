// Deep-link chips. One feed entry produces two links, so the editor list and
// the visualizer list cannot drift.
//
// Both schemes are confirmed against the deployed builds, not just the source:
//   editor      #load=<staticUrl>                      (gtfs-zone-editor page-state-manager)
//   visualizer  #scheduled=…&rt_vp=…&rt_tu=…&rt_al=…&cors= (gtfs-zone-rt-viewer feed-url)
//
// `cors` is a compact flag list: `s` proxies the scheduled source, `r` proxies
// the realtime sources. The per-feed values are copied from gtfs-zone-rt-viewer's
// examples.ts, which records which hosts actually send CORS headers.
// raw.githubusercontent.com and gtfs-zone.github.io do, so Columbia County's
// and Amtrak's scheduled halves are `s`-less; cdn.mbta.com and rt.gtfs.zone
// do not.

export interface RealtimeTriple {
  vehiclePositions: string;
  tripUpdates: string;
  serviceAlerts: string;
}

export interface FeedChip {
  /** Key of the feed's descriptor in the catalogs' `feeds` section. */
  id: 'mbta' | 'amtrak' | 'columbiaCounty';
  name: string;
  feedUrl: string;
  realtime: RealtimeTriple;
  /** Proxy the scheduled source. */
  scheduledCors: boolean;
  /** Proxy the realtime sources. */
  realtimeCors: boolean;
}

const EDITOR = 'https://edit.gtfs.zone';
const VISUALIZER = 'https://viz.rt.gtfs.zone';
const RT = 'https://rt.gtfs.zone';

function ours(feed: string): RealtimeTriple {
  return {
    vehiclePositions: `${RT}/${feed}/vehicle_positions.pb`,
    tripUpdates: `${RT}/${feed}/trip_updates.pb`,
    serviceAlerts: `${RT}/${feed}/service_alerts.pb`,
  };
}

export const feeds: FeedChip[] = [
  {
    id: 'mbta',
    name: 'MBTA',
    feedUrl: 'https://cdn.mbta.com/MBTA_GTFS.zip',
    realtime: {
      vehiclePositions: 'https://cdn.mbta.com/realtime/VehiclePositions.pb',
      tripUpdates: 'https://cdn.mbta.com/realtime/TripUpdates.pb',
      serviceAlerts: 'https://cdn.mbta.com/realtime/Alerts.pb',
    },
    scheduledCors: true,
    realtimeCors: true,
  },
  {
    id: 'amtrak',
    name: 'Amtrak',
    feedUrl: 'https://gtfs-zone.github.io/amtrak-gtfs/amtrak_gtfs.zip',
    realtime: ours('amtrak'),
    scheduledCors: false,
    realtimeCors: true,
  },
  {
    id: 'columbiaCounty',
    name: 'Columbia County',
    feedUrl:
      'https://raw.githubusercontent.com/columbia-county-ny-transit/gtfs-generator/refs/heads/main/columbia_county_gtfs.zip',
    realtime: ours('columbia-county'),
    scheduledCors: false,
    realtimeCors: true,
  },
];

export function editorLink(feed: FeedChip): string {
  return `${EDITOR}/#load=${feed.feedUrl}`;
}

export function visualizerLink(feed: FeedChip): string {
  const cors = [
    feed.scheduledCors ? 's' : '',
    feed.realtimeCors ? 'r' : '',
  ].filter(Boolean);
  const params = new URLSearchParams({
    scheduled: feed.feedUrl,
    rt_vp: feed.realtime.vehiclePositions,
    rt_tu: feed.realtime.tripUpdates,
    rt_al: feed.realtime.serviceAlerts,
  });
  if (cors.length > 0) {
    params.set('cors', cors.join(','));
  }
  return `${VISUALIZER}/#${params.toString()}`;
}
