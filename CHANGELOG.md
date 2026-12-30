# isotropic-duration-to-string Changelog

## 0.4.3 - 2026-12-29

### Changed

- Fixed an example for daylight saving time in the README. It had the wrong date and threw an error.
- The README has badges now, and its license link is fixed.
- Recommends `node ^26.15.1` / `npm ^11.21.3`.

### Internal

- The `lint` script includes `package.json`.

No runtime behavior changed in this release.

## 0.4.2 - 2026-08-23

### Changed

- Recommends `node ^26.7.0` / `npm ^11.19.0`.
- `repository` now uses npm's preferred object form with explicit `type` and `url` properties rather than the `github:` shorthand. This is package metadata only.

No runtime behavior changed in this release.

## 0.4.1 - 2026-07-20

### Fixed

**Fractional millisecond durations no longer throw.** A number or numeric string with sub-millisecond precision such as `1.5` or `'250.75'` was passed straight to `Temporal.Duration.from`, which rejects non-integer values and produced an `Invalid duration` error. The value is now truncated with `Math.floor` before conversion, so `{ duration: 1.5 }` yields `'0.001 seconds'`.

This matters in practice because `performance.now()` returns fractional milliseconds, so any caller timing an operation with it and passing the raw difference was hitting this.

## 0.4.0 - 2026-07-15

### Breaking changes

**`moment-timezone` was replaced by the built-in `Temporal` API.** The dependency was removed entirely. `isotropic-error` is now the only runtime dependency.

This changes what the `beginTime`, `duration`, and `endTime` options accept:

| | 0.3.x (moment) | 0.4.0 (Temporal) |
| --- | --- | --- |
| `beginTime` / `endTime` | anything `moment()` accepts: `Date`, epoch number, a wide range of strings, moment objects, `[y, m, d]` arrays, `{ year, month, … }` objects | `Temporal.ZonedDateTime`, `Temporal.Instant`, `Temporal.PlainDateTime`, `Date`, epoch-millisecond number, or an ISO 8601 string |
| `duration` | number of milliseconds, moment duration, or a moment duration-like object | number of milliseconds, numeric string, `Temporal.Duration`, or a Temporal duration-like object |

Moment's string parsing was famously permissive; Temporal's is strict ISO 8601. **Non-ISO date strings that moment accepted will now be rejected** with an `isotropic-error` (`Invalid beginTime` / `Invalid endTime`). If you pass user-supplied or legacy-format date strings, parse them yourself and hand in a `Temporal` value or a `Date`.

Moment objects are no longer accepted. `Date` instances still are, via `toTemporalInstant`.

#### Migration

The output format is unchanged: `'1 day 1 hour 1 minute 1.000 seconds'` and `'0.000 seconds'` for a zero duration. So anything that only reads the returned string and passes numeric millisecond durations needs no change at all. That covers the common case, including `isotropic-logger`'s task timing.

Act only if you pass date-like values:

```javascript
// Before: moment parsed this
_durationToString({
    beginTime: '01/15/2024',
    endTime: '01/16/2024'
});

// After: supply an ISO string, a Date, or a Temporal value
_durationToString({
    beginTime: Temporal.PlainDate.from('2024-01-15').toZonedDateTime(Temporal.Now.timeZoneId()),
    endTime: Temporal.PlainDate.from('2024-01-16').toZonedDateTime(Temporal.Now.timeZoneId())
});
```

Note that if you are also upgrading `isotropic-logger` to 0.5.0, it now passes a `duration` in milliseconds rather than `beginTime`/`endTime` moments, so that integration is already handled.

### Changed

- Calendar-aware differences between two times are computed by borrowing across millisecond, second, minute, hour, day, month, and year components using `Temporal.PlainYearMonth` to get the correct length of the preceding month. Month and year boundaries are therefore respected rather than approximated from a fixed millisecond count.
- `description` rewritten and `keywords` expanded.
- Recommends `node ^26.5.0` / `npm ^11.17.0`. The implementation uses the global `Temporal` so it may not work on older engines without a polyfill.

### Internal

- Test suite migrated from Mocha to the built-in `node --test` runner.
- The Babel toolchain and build scripts were removed.
- Source moved from `js/` to `lib/`.
- `isotropic-dev-dependencies` updated to `~0.4.0`.
- `isotropic-error` updated to `~0.14.0`.

## 0.3.1 - 2025-04-10

### Changed

- A comprehensive README was added.
- `eslint` pinned at `~9.8.0` as a direct dev dependency.
- `isotropic-dev-dependencies` bumped to `~0.3.1`.
- `isotropic-error` bumped to `~0.13.1`.

No runtime behavior changed in this release.

## 0.3.0 - 2024-07-30

### Breaking changes

**The package is now an ES module.** `"type": "module"` was added to `package.json`. CommonJS consumers can no longer `require('isotropic-duration-to-string')`.

#### Migration

Switch to `import`:

```javascript
// Before
const _durationToString = require('isotropic-duration-to-string');

// After
import _durationToString from 'isotropic-duration-to-string';
```

### Changed

- `moment-timezone` bumped to `~0.5.45`.
- `isotropic-error` bumped to `~0.13.0`.
- ESLint moved to flat config.
- Coverage tooling switched from `nyc` to `c8`.
- `repository` given an explicit `github:` prefix.
- Recommends `node ^22.5.1` / `npm ^10.8.2`.

No source changes in this release.

## 0.2.0 - 2021-02-22

### Changed

- The entire dev toolchain was replaced by a single `isotropic-dev-dependencies` dev dependency.
- `moment-timezone` bumped to `~0.5.33`.
- `isotropic-error` bumped to `~0.12.0`.
- Recommends `node ^14.15.5` / `npm ^7.5.4`.

No runtime behavior changed in this release.

## 0.1.0 - 2020-07-27

Initial release.

- Default export takes an options object with `beginTime`, `duration`, and `endTime`, and returns a human-readable string such as `'1 day 1 hour 1 minute 1.000 seconds'`.
- Any two of the three options determine the third. A `duration` alone is measured back from the current time.
- A zero-length duration returns `'0.000 seconds'`.
- A reversed range is normalized, so order does not matter.
- Units are pluralized correctly and omitted when zero, except for the trailing seconds component, which always appears with three decimal places.
- Invalid inputs throw an `isotropic-error` with a message identifying which option was bad.
- Depends on `isotropic-error` and `moment-timezone`.
- Recommends `node ^12.18.3` / `npm ^6.14.6`.
