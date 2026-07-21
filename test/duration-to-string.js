import _chai from 'isotropic-dev-dependencies/lib/chai.js';
import _durationToString from '../lib/duration-to-string.js';
import _test from 'node:test';

const _closeEnough = (actual, expected) => {
        actual = actual.split(' ');
        expected = expected.split(' ');

        _chai.expect(actual.length).to.equal(expected.length);

        for (let index = 0; index < actual.length; index += 1) {
            if (index === actual.length - 2) {
                _chai.expect(+actual[index]).to.be.closeTo(+expected[index], .5);
            } else {
                _chai.expect(actual[index]).to.equal(expected[index]);
            }
        }
    },
    _nowMilliseconds = () => Temporal.Now.instant().epochMilliseconds;

_test.describe('duration-to-string', () => {
    _test.it('should export a function', () => {
        _chai.expect(_durationToString).to.be.a('function');
    });

    _test.it('should provide a formatted text representation of a Temporal.Duration instance', () => {
        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 0
            })
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 1
            })
        })).to.equal('0.001 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 89
            })
        })).to.equal('0.089 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 987
            })
        })).to.equal('0.987 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 17711
            })
        })).to.equal('17.711 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 60000
            })
        })).to.equal('1 minute 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 121393
            })
        })).to.equal('2 minutes 1.393 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 3600000
            })
        })).to.equal('1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 63245986
            })
        })).to.equal('17 hours 34 minutes 5.986 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 86400000
            })
        })).to.equal('1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 701408733
            })
        })).to.equal('8 days 2 hours 50 minutes 8.733 seconds');
    });

    _test.it('should provide a formatted text representation of a duration number of milliseconds', () => {
        _chai.expect(_durationToString({
            duration: 0
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            duration: 1
        })).to.equal('0.001 seconds');

        _chai.expect(_durationToString({
            duration: 89
        })).to.equal('0.089 seconds');

        _chai.expect(_durationToString({
            duration: 987
        })).to.equal('0.987 seconds');

        _chai.expect(_durationToString({
            duration: 1000 * (1 + Math.sqrt(5)) / 2
        })).to.equal('1.618 seconds');

        _chai.expect(_durationToString({
            duration: 17711
        })).to.equal('17.711 seconds');

        _chai.expect(_durationToString({
            duration: 60000
        })).to.equal('1 minute 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 121393
        })).to.equal('2 minutes 1.393 seconds');

        _chai.expect(_durationToString({
            duration: 3600000
        })).to.equal('1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 63245986
        })).to.equal('17 hours 34 minutes 5.986 seconds');

        _chai.expect(_durationToString({
            duration: 86400000
        })).to.equal('1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 701408733
        })).to.equal('8 days 2 hours 50 minutes 8.733 seconds');
    });

    _test.it('should provide a formatted text representation of a duration numeric string', () => {
        _chai.expect(_durationToString({
            duration: '0'
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            duration: '1'
        })).to.equal('0.001 seconds');

        _chai.expect(_durationToString({
            duration: '89'
        })).to.equal('0.089 seconds');

        _chai.expect(_durationToString({
            duration: '987'
        })).to.equal('0.987 seconds');

        _chai.expect(_durationToString({
            duration: `${1000 * (1 + Math.sqrt(5)) / 2}`
        })).to.equal('1.618 seconds');

        _chai.expect(_durationToString({
            duration: '17711'
        })).to.equal('17.711 seconds');

        _chai.expect(_durationToString({
            duration: '60000'
        })).to.equal('1 minute 0.000 seconds');

        _chai.expect(_durationToString({
            duration: '121393'
        })).to.equal('2 minutes 1.393 seconds');

        _chai.expect(_durationToString({
            duration: '3600000'
        })).to.equal('1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: '63245986'
        })).to.equal('17 hours 34 minutes 5.986 seconds');

        _chai.expect(_durationToString({
            duration: '86400000'
        })).to.equal('1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: '701408733'
        })).to.equal('8 days 2 hours 50 minutes 8.733 seconds');
    });

    _test.it('should provide a formatted text representation of a duration object', () => {
        _chai.expect(_durationToString({
            duration: {
                seconds: 0
            }
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            duration: {
                milliseconds: 1
            }
        })).to.equal('0.001 seconds');

        _chai.expect(_durationToString({
            duration: {
                milliseconds: 89
            }
        })).to.equal('0.089 seconds');

        _chai.expect(_durationToString({
            duration: {
                milliseconds: 987
            }
        })).to.equal('0.987 seconds');

        _chai.expect(_durationToString({
            duration: {
                milliseconds: 17711
            }
        })).to.equal('17.711 seconds');

        _chai.expect(_durationToString({
            duration: {
                minutes: 1
            }
        })).to.equal('1 minute 0.000 seconds');

        _chai.expect(_durationToString({
            duration: {
                milliseconds: 393,
                minutes: 2,
                seconds: 1
            }
        })).to.equal('2 minutes 1.393 seconds');

        _chai.expect(_durationToString({
            duration: {
                minutes: 60
            }
        })).to.equal('1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: {
                hours: 17,
                milliseconds: 986,
                minutes: 34,
                seconds: 5
            }
        })).to.equal('17 hours 34 minutes 5.986 seconds');

        _chai.expect(_durationToString({
            duration: {
                days: 1
            }
        })).to.equal('1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: {
                days: 8,
                hours: 2,
                milliseconds: 733,
                minutes: 50,
                seconds: 8
            }
        })).to.equal('8 days 2 hours 50 minutes 8.733 seconds');
    });

    _test.it('should provide a formatted text representation of an ISO 8601 duration string', () => {
        _chai.expect(_durationToString({
            duration: 'PT0S'
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            duration: 'PT0.001S'
        })).to.equal('0.001 seconds');

        _chai.expect(_durationToString({
            duration: 'PT0.089S'
        })).to.equal('0.089 seconds');

        _chai.expect(_durationToString({
            duration: 'PT0.987S'
        })).to.equal('0.987 seconds');

        _chai.expect(_durationToString({
            duration: 'PT17.711S'
        })).to.equal('17.711 seconds');

        _chai.expect(_durationToString({
            duration: 'PT1M'
        })).to.equal('1 minute 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 'PT2M1.393S'
        })).to.equal('2 minutes 1.393 seconds');

        _chai.expect(_durationToString({
            duration: 'PT1H'
        })).to.equal('1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 'PT17H34M5.986S'
        })).to.equal('17 hours 34 minutes 5.986 seconds');

        _chai.expect(_durationToString({
            duration: 'P1D'
        })).to.equal('1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 'P8DT2H50M8.733S'
        })).to.equal('8 days 2 hours 50 minutes 8.733 seconds');
    });

    _test.it('should allow a customizable begin time with duration as a Temporal.Duration instance', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-01-01T00:00:00-05:00[America/New_York]'),
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            })
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]'),
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            })
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]'),
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            })
        })).to.equal('30 days 1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]'),
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            })
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable begin time with duration as a number of milliseconds', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-01-01T00:00:00-05:00[America/New_York]'),
            duration: 2592000000
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]'),
            duration: 2592000000
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]'),
            duration: 2592000000
        })).to.equal('30 days 1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]'),
            duration: 2592000000
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable begin time with duration as a numeric string', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-01-01T00:00:00-05:00[America/New_York]'),
            duration: '2592000000'
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]'),
            duration: '2592000000'
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]'),
            duration: '2592000000'
        })).to.equal('30 days 1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]'),
            duration: '2592000000'
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable begin time with duration as an ISO 8601 duration string', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-01-01T00:00:00-05:00[America/New_York]'),
            duration: 'P30D'
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]'),
            duration: 'P30D'
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]'),
            duration: 'P30D'
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]'),
            duration: 'P30D'
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable end time with duration as a Temporal.Duration instance', () => {
        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            }),
            endTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]')
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            }),
            endTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]')
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            }),
            endTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]')
        })).to.equal('30 days 1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: Temporal.Duration.from({
                milliseconds: 2592000000
            }),
            endTime: Temporal.ZonedDateTime.from('2020-05-01T00:00:00-04:00[America/New_York]')
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable end time with duration as a number of milliseconds', () => {
        _chai.expect(_durationToString({
            duration: 2592000000,
            endTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]')
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 2592000000,
            endTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]')
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 2592000000,
            endTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]')
        })).to.equal('30 days 1 hour 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 2592000000,
            endTime: Temporal.ZonedDateTime.from('2020-05-01T00:00:00-04:00[America/New_York]')
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable end time with duration as a numeric string', () => {
        _chai.expect(_durationToString({
            duration: '2592000000',
            endTime: Temporal.ZonedDateTime.from('2020-02-01T00:00:00-05:00[America/New_York]')
        })).to.equal('30 days 0.000 seconds');

        _chai.expect(_durationToString({
            duration: '2592000000',
            endTime: Temporal.ZonedDateTime.from('2020-05-01T00:00:00-04:00[America/New_York]')
        })).to.equal('1 month 0.000 seconds');
    });

    _test.it('should allow a customizable end time with duration as an ISO 8601 duration string', () => {
        _chai.expect(_durationToString({
            duration: 'P30D',
            endTime: Temporal.ZonedDateTime.from('2020-03-01T00:00:00-05:00[America/New_York]')
        })).to.equal('1 month 1 day 0.000 seconds');

        _chai.expect(_durationToString({
            duration: 'P30D',
            endTime: Temporal.ZonedDateTime.from('2020-04-01T00:00:00-04:00[America/New_York]')
        })).to.equal('30 days 0.000 seconds');
    });

    _test.it('should accept a begin time and end time as Date instances', () => {
        _chai.expect(_durationToString({
            beginTime: new globalThis.Date('2000-01-01T00:00:00.000Z'),
            endTime: new globalThis.Date('2001-02-02T01:01:01.001Z')
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time and end time as ISO strings', () => {
        _chai.expect(_durationToString({
            beginTime: '2000-01-01T00:00:00.000Z',
            endTime: '2001-02-02T01:01:01.001Z'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time and end time as numbers of milliseconds since the unix epoch', () => {
        _chai.expect(_durationToString({
            beginTime: 946684800000,
            endTime: 981075661001
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time and end time as Temporal.Instant instances', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.Instant.from('2000-01-01T00:00:00.000Z'),
            endTime: Temporal.Instant.from('2001-02-02T01:01:01.001Z')
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time and end time as Temporal.PlainDateTime instances', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.PlainDateTime.from('2000-01-01T00:00:00'),
            endTime: Temporal.PlainDateTime.from('2001-02-02T01:01:01.001')
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time and end time as local date-time strings', () => {
        _chai.expect(_durationToString({
            beginTime: '2000-01-01T00:00:00',
            endTime: '2001-02-02T01:01:01.001'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');
    });

    _test.it('should accept a begin time as a zoned date-time string', () => {
        _chai.expect(_durationToString({
            beginTime: '2020-03-01T00:00:00-05:00[America/New_York]',
            duration: 2592000000
        })).to.equal('30 days 1 hour 0.000 seconds');
    });

    _test.it('should calculate the duration between a begin time and end time when duration is null or undefined', () => {
        _chai.expect(_durationToString({
            beginTime: 0,
            endTime: 0
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: 0,
            duration: null,
            endTime: 0
        })).to.equal('0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: '2000-01-01T00:00:00.000Z',
            endTime: '2001-02-02T01:01:01.001Z'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');

        _chai.expect(_durationToString({
            beginTime: '2000-01-01T00:00:00.000Z',
            duration: null,
            endTime: '2001-02-02T01:01:01.001Z'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');

        _chai.expect(_durationToString({
            beginTime: '2000-01-01T00:00:00.000Z',
            endTime: '2002-03-03T02:02:02.002Z'
        })).to.equal('2 years 2 months 2 days 2 hours 2 minutes 2.002 seconds');

        _chai.expect(_durationToString({
            beginTime: '2019-02-02T01:01:01.001Z',
            endTime: '2020-01-01T00:00:00.000Z'
        })).to.equal('10 months 29 days 22 hours 58 minutes 58.999 seconds');

        _chai.expect(_durationToString({
            beginTime: '2020-11-15T12:00:00.000Z',
            endTime: '2021-01-10T12:00:00.000Z'
        })).to.equal('1 month 26 days 0.000 seconds');
    });

    _test.it('should calculate the duration between a begin time and now when duration is null or undefined', () => {
        _closeEnough(_durationToString({
            beginTime: _nowMilliseconds() - 61111
        }), '1 minute 1.111 seconds');

        _closeEnough(_durationToString({
            beginTime: _nowMilliseconds() - 61111,
            duration: null
        }), '1 minute 1.111 seconds');

        _closeEnough(_durationToString({
            beginTime: 0
        }), _durationToString({
            beginTime: 0,
            endTime: _nowMilliseconds()
        }));

        _closeEnough(_durationToString({
            beginTime: 0,
            duration: null
        }), _durationToString({
            beginTime: 0,
            endTime: _nowMilliseconds()
        }));
    });

    _test.it('should calculate the duration between an end time and now when duration is null or undefined', () => {
        _closeEnough(_durationToString({
            endTime: _nowMilliseconds() + 61111
        }), '1 minute 1.111 seconds');

        _closeEnough(_durationToString({
            duration: null,
            endTime: _nowMilliseconds() + 61111
        }), '1 minute 1.111 seconds');

        _closeEnough(_durationToString({
            endTime: 0
        }), _durationToString({
            beginTime: 0,
            endTime: _nowMilliseconds()
        }));

        _closeEnough(_durationToString({
            duration: null,
            endTime: 0
        }), _durationToString({
            beginTime: 0,
            endTime: _nowMilliseconds()
        }));
    });

    _test.it('should provide a positive duration if the begin time is after the end time', () => {
        _chai.expect(_durationToString({
            beginTime: '2001-02-02T01:01:01.001Z',
            endTime: '2000-01-01T00:00:00.000Z'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');

        _chai.expect(_durationToString({
            beginTime: '2001-02-02T01:01:01.001Z',
            duration: null,
            endTime: '2000-01-01T00:00:00.000Z'
        })).to.equal('1 year 1 month 1 day 1 hour 1 minute 1.001 seconds');

        _chai.expect(_durationToString({
            beginTime: '2002-03-03T02:02:02.002Z',
            endTime: '2000-01-01T00:00:00.000Z'
        })).to.equal('2 years 2 months 2 days 2 hours 2 minutes 2.002 seconds');
    });

    _test.it('should represent elapsed time across a daylight saving time transition', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2026-03-08T00:00:00-05:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2026-03-09T00:00:00-04:00[America/New_York]')
        })).to.equal('23 hours 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2026-11-01T00:00:00-04:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2026-11-02T00:00:00-05:00[America/New_York]')
        })).to.equal('1 day 1 hour 0.000 seconds');
    });

    _test.it('should represent short intervals spanning a daylight saving time transition', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2026-03-08T01:30:00-05:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2026-03-08T03:00:00-04:00[America/New_York]')
        })).to.equal('30 minutes 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2026-03-08T03:00:00-04:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2026-03-08T01:30:00-05:00[America/New_York]')
        })).to.equal('30 minutes 0.000 seconds');

        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2026-11-01T01:30:00-04:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2026-11-01T01:00:00-05:00[America/New_York]')
        })).to.equal('30 minutes 0.000 seconds');
    });

    _test.it('should represent elapsed time between different time zones', () => {
        _chai.expect(_durationToString({
            beginTime: Temporal.ZonedDateTime.from('2025-01-01T12:00:00-05:00[America/New_York]'),
            endTime: Temporal.ZonedDateTime.from('2025-01-01T10:00:00-08:00[America/Los_Angeles]')
        })).to.equal('1 hour 0.000 seconds');
    });

    _test.it('should throw on invalid input', () => {
        _chai.expect(() => {
            _durationToString({
                duration: NaN
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: Infinity
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({});
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: null
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: 'invalid duration'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: Symbol('invalid duration')
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: {
                    months: 1.5
                }
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: true
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date',
                duration: 1
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date',
                duration: Temporal.Duration.from({
                    milliseconds: 1
                })
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date',
                duration: '1'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date',
                duration: 'PT0.001S'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 'not a date',
                duration: null
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 0,
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                beginTime: 0,
                duration: null,
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: 1,
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: Temporal.Duration.from({
                    milliseconds: 1
                }),
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: '1',
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: 'PT0.001S',
                endTime: 'not a date'
            });
        }).to.throw();

        _chai.expect(() => {
            _durationToString({
                duration: null,
                endTime: 'not a date'
            });
        }).to.throw();
    });
});
