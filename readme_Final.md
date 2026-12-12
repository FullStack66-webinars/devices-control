# HW48: Storage recovery and platform filtering

## Storage recovery

Devices are loaded from `fs66-devices-v1` in localStorage when the application mounts. A reload discards the previous in-memory React state.

If the saved JSON is malformed or has an invalid device format, `loadDevices()` returns the demo list from `src/data/devices.ts` with `canPersist: false`. Previously added devices therefore disappear from the displayed list immediately after reload: the application cannot read them from the corrupted entry. The corrupted text in localStorage is still preserved.

The warning explains that changes are not being saved. You can continue changing the displayed list while saving is disabled.

- **Cancel confirmation:** keeps saving disabled and leaves the corrupted entry untouched.
- **Confirm Resume saving:** replaces the old entry with the full current list, including changes made after the load failure and devices hidden by the filter.

Recovery resumes saving; it does not repair corrupted JSON or restore the previous device list. `canPersist` is React state so confirmation can change it. The saving `useEffect` depends on `devices` and `canPersist`, and saves only when permission is enabled. As specified by the assignment, writes are assumed to succeed after confirmation.

A valid saved empty array stays empty after reload. Missing storage uses the demo list with saving enabled.

## Platform filter

The platform dropdown offers All, Android, iOS, Linux, Windows, and macOS. It defaults to All after each reload. Matching devices are derived from the full list during rendering; filtering does not remove devices or change the saved list. Counters and name validation continue to use all devices. A message appears when no devices match.

## Verification

Run `npm run typecheck`, `npm run lint`, and `npm run build` for static and build checks. Browser verification is performed by the user:

- Add, rename, toggle, and delete devices; reload to verify persistence.
- Replace the storage value with `not-json`, reload, and verify demo devices and the saving warning appear.
- Change devices before confirmation and cancel recovery; confirm the corrupted entry stays unchanged.
- Confirm recovery and reload; verify changes made after the failure persist.
- Select each platform and All, including a platform with no matching devices; counters should still reflect the full list.
- Recover saving while a filter is active; reload and verify hidden devices remain and the filter resets to All.
- Delete all devices and reload; verify the list remains empty.

These browser scenarios are a checklist, not a claim that all have been completed.
