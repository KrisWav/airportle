/**
 * Airports the daily answer is picked from.
 * Only large airports with good AeroDataBox coverage – small ones return empty boards.
 * TODO: extend to ~300 airports. Never reorder or remove entries once live,
 * otherwise past days in the archive change their answer.
 */
export const DAILY_POOL: readonly string[] = [
  'VIE', 'PRG', 'LHR', 'CDG', 'FRA', 'AMS', 'MAD', 'BCN', 'FCO', 'MUC',
  'ZRH', 'IST', 'DXB', 'DOH', 'JFK', 'LAX', 'ORD', 'ATL', 'YYZ', 'MEX',
  'GRU', 'EZE', 'BOG', 'SCL', 'JNB', 'CAI', 'ADD', 'NBO', 'DEL', 'BOM',
  'BKK', 'SIN', 'KUL', 'HKG', 'ICN', 'NRT', 'HND', 'PEK', 'PVG', 'SYD',
  'MEL', 'AKL', 'CPH', 'OSL', 'ARN', 'HEL', 'WAW', 'BUD', 'ATH', 'LIS',
]
