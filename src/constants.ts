/**
 * Hard ceiling for every free-text field in the UI.
 *
 * Applied twice on purpose: as `maxLength` on the inputs (so typing and pasting
 * are capped in the browser) and again when the value enters the store, which
 * an attacker cannot skip by deleting the attribute in devtools. Neither is a
 * substitute for the backend enforcing its own limits.
 */
export const MAX_INPUT_LENGTH = 512

/**
 * Same idea for the numeric fields (VUs, ramp-up, duration), expressed in
 * digits because that is what the user is typing. The browser ignores
 * `maxLength` on `type="number"`, so the cap is applied in the change handler
 * and again on the way into the store.
 */
export const MAX_NUMBER_INPUT_LENGTH = 5

/** The largest value `MAX_NUMBER_INPUT_LENGTH` digits can spell. */
export const MAX_NUMBER_INPUT_VALUE = 99_999

/**
 * RFC 9110 field-name grammar. Header names are a strict token set, so anything
 * outside it — spaces, colons, and above all CR/LF — is rejected rather than
 * forwarded. This is the injection that a frontend can genuinely prevent:
 * a newline smuggled into a name or value lets an attacker split the request
 * and forge additional headers.
 */
const HEADER_NAME_RE = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/
const CONTROL_CHARS_RE = /[\r\n\0]/

export function isValidHeaderName(name: string): boolean {
  return HEADER_NAME_RE.test(name)
}

export function hasControlChars(value: string): boolean {
  return CONTROL_CHARS_RE.test(value)
}

/** Truncates a string to the field ceiling. */
export function clampText(value: string): string {
  return value.length > MAX_INPUT_LENGTH ? value.slice(0, MAX_INPUT_LENGTH) : value
}

/**
 * Caps magnitude only — it never rounds an invalid value into a valid one, so a
 * VU count above the form's own ceiling still reaches validation as too high.
 * `NaN` (an emptied field) passes through untouched for the same reason.
 */
export function clampNumberInput(value: number): number {
  if (!Number.isFinite(value)) return value
  return Math.max(-MAX_NUMBER_INPUT_VALUE, Math.min(MAX_NUMBER_INPUT_VALUE, value))
}
