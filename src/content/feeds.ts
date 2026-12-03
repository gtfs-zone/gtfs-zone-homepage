// Real feeds linked from the editor and visualizer cards. One feed entry
// produces both links, so the two lists cannot drift.
//
// Both schemes are confirmed against the deployed builds, not just the source:
//   editor      #load=<staticUrl>                      (gtfs-zone-editor page-state-manager)
//   visualizer  #scheduled=…&rt_vp=…&rt_tu=…&rt_al=…&cors= (gtfs-zone-rt-viewer feed-url)
//
// A feed without keyless realtime has no `realtime` and is linked from the
// editor card only.
//
// `cors` is a compact flag list: `s` proxies the scheduled source, `r` proxies
// the realtime sources. A source is proxied when its host sends no
// Access-Control-Allow-Origin header: raw.githubusercontent.com,
// gtfs-zone.github.io and bdx.mecatran.com send one; cdn.mbta.com,
// rt.gtfs.zone, gtfsrt.api.translink.com.au and romamobilita.it do not.

import { links } from './links';

export interface RealtimeTriple {
  vehiclePositions: string;
  tripUpdates: string;
  serviceAlerts: string;
}

export interface FeedChip {
  id:
    | 'mbta'
    | 'amtrak'
    | 'columbiaCounty'
    | 'brisbane'
    | 'rome'
    | 'bordeaux'
    | 'freiburg';
  name: string;
  feedUrl: string;
  /** Absent when the feed has no keyless realtime. */
  realtime?: RealtimeTriple;
  /** Proxy the scheduled source. */
  scheduledCors: boolean;
  /** Proxy the realtime sources. */
  realtimeCors: boolean;
}

const RT = 'https://rt.gtfs.zone';
const TRANSLINK = 'https://gtfsrt.api.translink.com.au';
const ROMA = 'https://romamobilita.it/sites/default/files';
const BORDEAUX = 'https://bdx.mecatran.com/utw/ws/gtfsfeed';
// Bordeaux Métropole's published open-data key, not a private credential.
const BORDEAUX_KEY = 'apiKey=opendata-bordeaux-metropole-flux-gtfs-rt';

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
  {
    id: 'brisbane',
    name: 'Brisbane (TransLink)',
    feedUrl: `${TRANSLINK}/GTFS/SEQ_GTFS.zip`,
    realtime: {
      vehiclePositions: `${TRANSLINK}/api/realtime/SEQ/VehiclePositions`,
      tripUpdates: `${TRANSLINK}/api/realtime/SEQ/TripUpdates`,
      serviceAlerts: `${TRANSLINK}/api/realtime/SEQ/alerts`,
    },
    scheduledCors: true,
    realtimeCors: true,
  },
  {
    id: 'rome',
    name: 'Rome',
    feedUrl: `${ROMA}/rome_static_gtfs.zip`,
    realtime: {
      vehiclePositions: `${ROMA}/rome_rtgtfs_vehicle_positions_feed.pb`,
      tripUpdates: `${ROMA}/rome_rtgtfs_trip_updates_feed.pb`,
      serviceAlerts: `${ROMA}/rome_rtgtfs_service_alerts_feed.pb`,
    },
    scheduledCors: true,
    realtimeCors: true,
  },
  {
    id: 'bordeaux',
    name: 'Bordeaux (TBM)',
    feedUrl: `${BORDEAUX}/static/bordeaux?${BORDEAUX_KEY}`,
    realtime: {
      vehiclePositions: `${BORDEAUX}/vehicles/bordeaux?${BORDEAUX_KEY}`,
      tripUpdates: `${BORDEAUX}/realtime/bordeaux?${BORDEAUX_KEY}`,
      serviceAlerts: `${BORDEAUX}/alerts/bordeaux?${BORDEAUX_KEY}`,
    },
    scheduledCors: false,
    realtimeCors: false,
  },
  {
    id: 'freiburg',
    name: 'Freiburg (VAG)',
    feedUrl: 'https://www.vag-freiburg.de/fileadmin/gtfs/VAGFR.zip',
    scheduledCors: true,
    realtimeCors: false,
  },
];

export function editorLink(feed: FeedChip): string {
  return `${links.editor}/#load=${feed.feedUrl}`;
}

/** The visualizer link, or undefined for a feed without realtime. */
export function visualizerLink(feed: FeedChip): string | undefined {
  if (!feed.realtime) {
    return undefined;
  }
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
  return `${links.visualizer}/#${params.toString()}`;
}
