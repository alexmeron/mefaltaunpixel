// Sunrise and sunset by place, to switch the theme with the actual daylight.
// Everything is computed on the device: no location permission and no network request.

type Coords = [lat: number, lon: number]

/** Capital of each country (ISO 3166-1 alpha-2): latitude, longitude. */
const COUNTRIES = `AD:42.5,1.5;AE:24.5,54.4;AF:34.5,69.2;AG:17.1,-61.8;AL:41.3,19.8;AM:40.2,44.5;AO:-8.8,13.2;AR:-34.6,-58.4;AT:48.2,16.4;AU:-35.3,149.1;AZ:40.4,49.9;BA:43.9,18.4;BB:13.1,-59.6;BD:23.8,90.4;BE:50.8,4.4;BF:12.4,-1.5;BG:42.7,23.3;BH:26.2,50.6;BI:-3.4,29.4;BJ:6.5,2.6;BN:4.9,114.9;BO:-16.5,-68.1;BR:-15.8,-47.9;BS:25.1,-77.3;BT:27.5,89.6;BW:-24.7,25.9;BY:53.9,27.6;BZ:17.3,-88.8;CA:45.4,-75.7;CD:-4.3,15.3;CF:4.4,18.6;CG:-4.3,15.3;CH:46.9,7.4;CI:6.8,-5.3;CL:-33.4,-70.7;CM:3.9,11.5;CN:39.9,116.4;CO:4.7,-74.1;CR:9.9,-84.1;CU:23.1,-82.4;CV:14.9,-23.5;CY:35.2,33.4;CZ:50.1,14.4;DE:52.5,13.4;DJ:11.6,43.1;DK:55.7,12.6;DM:15.3,-61.4;DO:18.5,-69.9;DZ:36.8,3.1;EC:-0.2,-78.5;EE:59.4,24.7;EG:30.0,31.2;ER:15.3,38.9;ES:40.4,-3.7;ET:9.0,38.7;FI:60.2,24.9;FJ:-18.1,178.4;FR:48.9,2.4;GA:0.4,9.5;GB:51.5,-0.1;GD:12.1,-61.7;GE:41.7,44.8;GH:5.6,-0.2;GM:13.5,-16.6;GN:9.6,-13.6;GQ:3.8,8.8;GR:38.0,23.7;GT:14.6,-90.5;GW:11.9,-15.6;GY:6.8,-58.2;HN:14.1,-87.2;HR:45.8,16.0;HT:18.5,-72.3;HU:47.5,19.0;ID:-6.2,106.8;IE:53.3,-6.3;IL:31.8,35.2;IN:28.6,77.2;IQ:33.3,44.4;IR:35.7,51.4;IS:64.1,-21.9;IT:41.9,12.5;JM:18.0,-76.8;JO:31.9,35.9;JP:35.7,139.7;KE:-1.3,36.8;KG:42.9,74.6;KH:11.6,104.9;KM:-11.7,43.3;KP:39.0,125.8;KR:37.6,127.0;KW:29.4,48.0;KZ:51.2,71.4;LA:18.0,102.6;LB:33.9,35.5;LC:14.0,-61.0;LI:47.1,9.5;LK:6.9,79.9;LR:6.3,-10.8;LS:-29.3,27.5;LT:54.7,25.3;LU:49.6,6.1;LV:56.9,24.1;LY:32.9,13.2;MA:34.0,-6.8;MC:43.7,7.4;MD:47.0,28.9;ME:42.4,19.3;MG:-18.9,47.5;MK:42.0,21.4;ML:12.6,-8.0;MM:19.8,96.1;MN:47.9,106.9;MR:18.1,-15.9;MT:35.9,14.5;MU:-20.2,57.5;MV:4.2,73.5;MW:-14.0,33.8;MX:19.4,-99.1;MY:3.1,101.7;MZ:-25.9,32.6;NA:-22.6,17.1;NE:13.5,2.1;NG:9.1,7.5;NI:12.1,-86.3;NL:52.4,4.9;NO:59.9,10.8;NP:27.7,85.3;NZ:-41.3,174.8;OM:23.6,58.5;PA:9.0,-79.5;PE:-12.0,-77.0;PG:-9.4,147.2;PH:14.6,121.0;PK:33.7,73.1;PL:52.2,21.0;PT:38.7,-9.1;PY:-25.3,-57.6;QA:25.3,51.5;RO:44.4,26.1;RS:44.8,20.5;RU:55.8,37.6;RW:-1.9,30.1;SA:24.7,46.7;SB:-9.4,160.0;SC:-4.6,55.5;SD:15.6,32.5;SE:59.3,18.1;SG:1.3,103.8;SI:46.1,14.5;SK:48.1,17.1;SL:8.5,-13.2;SM:43.9,12.4;SN:14.7,-17.5;SO:2.0,45.3;SR:5.9,-55.2;SS:4.9,31.6;ST:0.3,6.7;SV:13.7,-89.2;SY:33.5,36.3;SZ:-26.3,31.1;TD:12.1,15.0;TG:6.1,1.2;TH:13.8,100.5;TJ:38.6,68.8;TL:-8.6,125.6;TM:37.9,58.4;TN:36.8,10.2;TO:-21.1,-175.2;TR:39.9,32.9;TT:10.7,-61.5;TW:25.0,121.6;TZ:-6.2,35.7;UA:50.5,30.5;UG:0.3,32.6;US:38.9,-77.0;UY:-34.9,-56.2;UZ:41.3,69.2;VA:41.9,12.5;VC:13.2,-61.2;VE:10.5,-66.9;VN:21.0,105.8;VU:-17.7,168.3;WS:-13.8,-171.8;YE:15.4,44.2;ZA:-25.7,28.2;ZM:-15.4,28.3;ZW:-17.8,31.0`
  .split(';')
  .reduce<Record<string, Coords>>((map, entry) => {
    const [code, pair] = entry.split(':')
    const [lat, lon] = pair.split(',').map(Number)
    map[code] = [lat, lon]
    return map
  }, {})

/** Device time zones in countries that span several, where the capital would be far off. */
const ZONES: Record<string, Coords> = {
  'Atlantic/Canary': [28.1, -15.4], 'Europe/Madrid': [40.4, -3.7],
  'America/New_York': [40.7, -74.0], 'America/Chicago': [41.9, -87.6], 'America/Denver': [39.7, -105.0],
  'America/Los_Angeles': [34.1, -118.2], 'America/Anchorage': [61.2, -149.9], 'Pacific/Honolulu': [21.3, -157.9],
  'America/Toronto': [43.7, -79.4], 'America/Vancouver': [49.3, -123.1], 'America/Halifax': [44.6, -63.6],
  'America/Sao_Paulo': [-23.6, -46.6], 'America/Manaus': [-3.1, -60.0], 'America/Mexico_City': [19.4, -99.1],
  'America/Tijuana': [32.5, -117.0], 'America/Argentina/Buenos_Aires': [-34.6, -58.4],
  'Australia/Sydney': [-33.9, 151.2], 'Australia/Melbourne': [-37.8, 145.0], 'Australia/Perth': [-31.9, 115.9],
  'Australia/Brisbane': [-27.5, 153.0], 'Australia/Adelaide': [-34.9, 138.6], 'Australia/Darwin': [-12.5, 130.8],
  'Asia/Yekaterinburg': [56.8, 60.6], 'Asia/Novosibirsk': [55.0, 82.9], 'Asia/Vladivostok': [43.1, 131.9],
  'Asia/Kolkata': [28.6, 77.2], 'Asia/Shanghai': [31.2, 121.5], 'Asia/Tokyo': [35.7, 139.7],
  'Pacific/Auckland': [-36.9, 174.8], 'Europe/London': [51.5, -0.1], 'Europe/Lisbon': [38.7, -9.1],
  'Atlantic/Azores': [37.7, -25.7], 'Europe/Moscow': [55.8, 37.6],
}

const RAD = Math.PI / 180
const DAY_MS = 86_400_000
const J1970 = 2440587.5
const J2000 = 2451545

const fromJulian = (j: number) => (j - J1970) * DAY_MS

/** Sunrise and sunset (ms since epoch) of the solar day `dayOffset` days from now. null at the poles. */
function solarDay(nowMs: number, [lat, lon]: Coords, dayOffset: number) {
  const n = Math.floor(nowMs / DAY_MS + J1970 - J2000 + 0.0008 + lon / 360) + dayOffset
  const meanNoon = n - lon / 360
  const anomaly = (357.5291 + 0.98560028 * meanNoon) % 360
  const centre = 1.9148 * Math.sin(anomaly * RAD) + 0.02 * Math.sin(2 * anomaly * RAD) + 0.0003 * Math.sin(3 * anomaly * RAD)
  const eclipticLon = (anomaly + centre + 180 + 102.9372) % 360
  const transit = J2000 + meanNoon + 0.0053 * Math.sin(anomaly * RAD) - 0.0069 * Math.sin(2 * eclipticLon * RAD)
  const declination = Math.asin(Math.sin(eclipticLon * RAD) * Math.sin(23.4397 * RAD))
  const cosHour = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(declination)) / (Math.cos(lat * RAD) * Math.cos(declination))
  if (cosHour > 1 || cosHour < -1) return { rise: null, set: null, polarNight: cosHour > 1 }
  const hour = Math.acos(cosHour) / (2 * Math.PI)
  return { rise: fromJulian(transit - hour), set: fromJulian(transit + hour), polarNight: false }
}

export interface Daylight {
  /** True between sunset and the next sunrise. */
  isNight: boolean
  /** ms epoch of the next sunrise or sunset, or null at the poles during polar day or night. */
  nextChange: number | null
}

export function daylightAt(coords: Coords, nowMs = Date.now()): Daylight {
  const events: { at: number; sunrise: boolean }[] = []
  let polarNight = false
  for (const offset of [-1, 0, 1, 2]) {
    const day = solarDay(nowMs, coords, offset)
    polarNight = day.polarNight
    if (day.rise !== null && day.set !== null) {
      events.push({ at: day.rise, sunrise: true }, { at: day.set, sunrise: false })
    }
  }
  events.sort((a, b) => a.at - b.at)
  const last = [...events].reverse().find((e) => e.at <= nowMs)
  const next = events.find((e) => e.at > nowMs)
  if (!last || !next) return { isNight: polarNight, nextChange: null }
  return { isNight: !last.sunrise, nextChange: next.at }
}

/** Best guess of where the visitor is, from the device's time zone and language. No permission needed. */
export function guessCoords(): Coords {
  let zone = ''
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { /* unsupported */ }
  if (ZONES[zone]) return ZONES[zone]

  // The UTC offset tells the rough longitude; the language region tells the country.
  const longitudeFromOffset = -new Date().getTimezoneOffset() / 4
  const languages = typeof navigator === 'undefined' ? [] : [...(navigator.languages ?? []), navigator.language]
  for (const tag of languages) {
    let region: string | undefined
    try { region = new Intl.Locale(tag).region } catch { /* malformed tag */ }
    const coords = region ? COUNTRIES[region] : undefined
    // Ignore a region that does not fit the time zone (e.g. an English browser in Spain).
    if (coords && Math.abs(coords[1] - longitudeFromOffset) < 40) return coords
  }
  return [40, longitudeFromOffset]
}
