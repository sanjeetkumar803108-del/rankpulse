interface UnitDef {
  dim: string;
  factor: number;
}

const UNIT_CONVERSIONS: Record<string, UnitDef> = {
  // Length (base: m)
  nm: { dim: 'length', factor: 1e-9 },
  'µm': { dim: 'length', factor: 1e-6 },
  um: { dim: 'length', factor: 1e-6 },
  mm: { dim: 'length', factor: 1e-3 },
  cm: { dim: 'length', factor: 1e-2 },
  dm: { dim: 'length', factor: 1e-1 },
  m: { dim: 'length', factor: 1 },
  km: { dim: 'length', factor: 1e3 },
  'å': { dim: 'length', factor: 1e-10 },
  angstrom: { dim: 'length', factor: 1e-10 },

  // Mass (base: kg)
  mg: { dim: 'mass', factor: 1e-6 },
  g: { dim: 'mass', factor: 1e-3 },
  gm: { dim: 'mass', factor: 1e-3 },
  kg: { dim: 'mass', factor: 1 },

  // Volume (base: m^3)
  ml: { dim: 'volume', factor: 1e-6 },
  cc: { dim: 'volume', factor: 1e-6 },
  cm3: { dim: 'volume', factor: 1e-6 },
  'cm^3': { dim: 'volume', factor: 1e-6 },
  l: { dim: 'volume', factor: 1e-3 },
  dm3: { dim: 'volume', factor: 1e-3 },
  'dm^3': { dim: 'volume', factor: 1e-3 },
  m3: { dim: 'volume', factor: 1 },
  'm^3': { dim: 'volume', factor: 1 },

  // Time (base: s)
  ns: { dim: 'time', factor: 1e-9 },
  'µs': { dim: 'time', factor: 1e-6 },
  us: { dim: 'time', factor: 1e-6 },
  ms: { dim: 'time', factor: 1e-3 },
  s: { dim: 'time', factor: 1 },
  sec: { dim: 'time', factor: 1 },
  min: { dim: 'time', factor: 60 },
  h: { dim: 'time', factor: 3600 },
  hr: { dim: 'time', factor: 3600 },

  // Energy (base: J)
  j: { dim: 'energy', factor: 1 },
  kj: { dim: 'energy', factor: 1e3 },
  megaj: { dim: 'energy', factor: 1e6 },
  cal: { dim: 'energy', factor: 4.184 },
  kcal: { dim: 'energy', factor: 4184 },

  // Power (base: W)
  mw: { dim: 'power', factor: 1e-3 },
  w: { dim: 'power', factor: 1 },
  kw: { dim: 'power', factor: 1e3 },
  megaw: { dim: 'power', factor: 1e6 },

  // Force (base: N)
  n: { dim: 'force', factor: 1 },
  kn: { dim: 'force', factor: 1e3 },
  dyne: { dim: 'force', factor: 1e-5 },

  // Frequency (base: Hz)
  hz: { dim: 'frequency', factor: 1 },
  khz: { dim: 'frequency', factor: 1e3 },
  mhz: { dim: 'frequency', factor: 1e6 },
  ghz: { dim: 'frequency', factor: 1e9 },

  // Current (base: A)
  'µa': { dim: 'current', factor: 1e-6 },
  ua: { dim: 'current', factor: 1e-6 },
  ma: { dim: 'current', factor: 1e-3 },
  a: { dim: 'current', factor: 1 },

  // Voltage (base: V)
  mv: { dim: 'voltage', factor: 1e-3 },
  v: { dim: 'voltage', factor: 1 },
  kv: { dim: 'voltage', factor: 1e3 },

  // Resistance (base: ohm)
  ohm: { dim: 'resistance', factor: 1 },
  ohms: { dim: 'resistance', factor: 1 },
  'ω': { dim: 'resistance', factor: 1 },
  kohm: { dim: 'resistance', factor: 1e3 },
  'kω': { dim: 'resistance', factor: 1e3 },
  megaohm: { dim: 'resistance', factor: 1e6 },

  // Speed (base: m/s)
  'm/s': { dim: 'speed', factor: 1 },
  'ms-1': { dim: 'speed', factor: 1 },
  'cm/s': { dim: 'speed', factor: 1e-2 },
  'km/h': { dim: 'speed', factor: 1000 / 3600 },
  kmph: { dim: 'speed', factor: 1000 / 3600 },

  // Pressure (base: Pa)
  pa: { dim: 'pressure', factor: 1 },
  kpa: { dim: 'pressure', factor: 1e3 },
  mpa: { dim: 'pressure', factor: 1e6 },
  bar: { dim: 'pressure', factor: 1e5 },
  atm: { dim: 'pressure', factor: 101325 },

  // Angle (base: rad)
  '°': { dim: 'angle', factor: Math.PI / 180 },
  deg: { dim: 'angle', factor: Math.PI / 180 },
  rad: { dim: 'angle', factor: 1 },

  // Charge (base: C)
  'µc': { dim: 'charge', factor: 1e-6 },
  uc: { dim: 'charge', factor: 1e-6 },
  mc: { dim: 'charge', factor: 1e-3 },
  c: { dim: 'charge', factor: 1 },

  // Capacitance (base: F)
  pf: { dim: 'capacitance', factor: 1e-12 },
  nf: { dim: 'capacitance', factor: 1e-9 },
  'µf': { dim: 'capacitance', factor: 1e-6 },
  uf: { dim: 'capacitance', factor: 1e-6 },
  mf: { dim: 'capacitance', factor: 1e-3 },
  f: { dim: 'capacitance', factor: 1 },

  // Percentage (base: %)
  '%': { dim: 'percent', factor: 1 },
  percent: { dim: 'percent', factor: 1 },
};

function normalizeUnitKey(rawUnit: string): string {
  const cleaned = rawUnit.replace(/\s+/g, '').replace(/μ/g, 'µ');
  if (!cleaned) return '';
  if (cleaned === 'MW') return 'megaw';
  if (cleaned === 'MJ') return 'megaj';
  if (cleaned === 'MPa') return 'mpa';
  if (cleaned === 'MHz') return 'mhz';
  if (cleaned === 'MΩ' || cleaned === 'Mohm' || cleaned === 'MOhm') return 'megaohm';
  return cleaned.toLowerCase();
}

export interface ParsedNumericalAnswer {
  value: number;
  unit: string;
  rawUnit: string;
}

/**
 * Parses a numerical answer string such as "0.02cm", "0.02 cm", ".02", or "1.5e3 J"
 * into its numeric value and normalized unit.
 */
export function parseNumericalAnswer(raw: string): ParsedNumericalAnswer | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(.*)$/i);
  if (!match) return null;

  const value = Number(match[1]);
  if (!Number.isFinite(value)) return null;

  const rawUnit = match[2].trim();
  const unit = normalizeUnitKey(rawUnit);
  return { value, unit, rawUnit };
}

/**
 * Extracts a short displayable unit suffix (e.g. "cm") from an expected answer string.
 */
export function extractExpectedUnit(expected?: string | number): string | null {
  const parsed = parseNumericalAnswer(String(expected ?? ''));
  if (!parsed || !parsed.rawUnit || parsed.rawUnit.length > 16) return null;
  return parsed.rawUnit;
}

function isCloseSameUnit(a: number, b: number): boolean {
  return Math.abs(a - b) <= Math.min(0.01, Math.max(1e-6, Math.abs(b) * 0.01)) + 1e-9;
}

/**
 * Grades a typed numerical response against an expected numerical answer,
 * handling space-insensitive units, rounding tolerance, and SI unit conversions.
 */
export function checkNumericalAnswer(
  typedRaw: string | number | undefined,
  expectedRaw: string | number | undefined
): boolean {
  const typedStr = String(typedRaw ?? '').trim();
  const expectedStr = String(expectedRaw ?? '').trim();
  if (!typedStr || !expectedStr) return false;

  const typed = parseNumericalAnswer(typedStr);
  const expected = parseNumericalAnswer(expectedStr);

  if (!typed || !expected) {
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
    return norm(typedStr) === norm(expectedStr);
  }

  if (typed.unit === '') {
    return isCloseSameUnit(typed.value, expected.value);
  }

  if (expected.unit === '') {
    return false;
  }

  if (typed.unit === expected.unit) {
    return isCloseSameUnit(typed.value, expected.value);
  }

  const typedDef = UNIT_CONVERSIONS[typed.unit];
  const expectedDef = UNIT_CONVERSIONS[expected.unit];
  if (typedDef && expectedDef && typedDef.dim === expectedDef.dim) {
    const typedBase = typed.value * typedDef.factor;
    const expectedBase = expected.value * expectedDef.factor;
    return Math.abs(typedBase - expectedBase) <= Math.max(1e-9, Math.abs(expectedBase) * 0.01);
  }

  return false;
}
