// Frontend mirror of business constants (SPEC §3, NFR-17).
// Do not hard-code business numbers inside components.

// SPEC §3: minimum battery percentage for a rental vehicle to be eligible (BR-02).
export const MIN_RENTAL_BATTERY_PCT = 20;

// SPEC §3 / D-01: live view polling interval (5 seconds).
export const POLL_INTERVAL_MS = 5000;

// SPEC §3: telemetry interval and stalled feed threshold (FR-03).
export const TELEMETRY_INTERVAL_SEC = 5;
export const STALLED_FEED_INTERVALS = 3;

// SPEC §3: maximum parking reservation window in hours (client-side hint only; server decides).
export const PARKING_MAX_WINDOW_H = 12;

// SPEC §3 / D-13: minutes after returning a rental vehicle during which the student may queue it for charging.
export const CHARGE_AFTER_RETURN_MIN = 30;

// SPEC §3 / BR-09: utilisation threshold (%) at or above which a Hub is highlighted near capacity.
export const NEAR_CAPACITY_PCT = 85;

// CONTRACTS §10 / §11: maximum character length for operator alert/incident notes and resolution notes.
export const OPERATOR_NOTES_MAX = 1000;

// CONTRACTS §4: maximum character length for student vehicle fault report notes (FR-13).
export const STUDENT_NOTES_MAX = 500;

// SPEC §3 / FR-52: minimum reason length for an operator charging queue override.
export const OVERRIDE_REASON_MIN_CHARS = 10;

// CONTRACTS §14: allowed duration range (seconds) for telemetry demo stall.
export const DEMO_STALL_MIN_SEC = 1;
export const DEMO_STALL_MAX_SEC = 600;

// CONTRACTS §8.2: default target battery percentage for fleet charging dispatch.
export const FULL_CHARGE_PCT = 100;

// SPEC §3 / BR-08: destination FLEET occupancy limit (%) above which redistribution requires override + reason.
export const REDISTRIBUTION_DEST_LIMIT_PCT = 85;

// SPEC §3 / FR-55: maximum simulation horizon in simulated hours.
export const SIM_MAX_HORIZON_H = 24;

// SPEC §3 / FR-56: simulation reporting interval in simulated minutes.
export const SIM_INTERVAL_MIN = 15;




