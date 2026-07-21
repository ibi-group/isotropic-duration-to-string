import _Error from 'isotropic-error';

const _toZonedDateTime = value => {
        if (value instanceof Temporal.ZonedDateTime) {
            return value;
        }

        if (value instanceof Temporal.Instant) {
            return value.toZonedDateTimeISO(Temporal.Now.timeZoneId());
        }

        if (value instanceof Temporal.PlainDateTime) {
            return value.toZonedDateTime(Temporal.Now.timeZoneId());
        }

        if (typeof value?.toTemporalInstant === 'function') {
            return value.toTemporalInstant().toZonedDateTimeISO(Temporal.Now.timeZoneId());
        }

        if (typeof value === 'number') {
            return Temporal.Instant.fromEpochMilliseconds(value).toZonedDateTimeISO(Temporal.Now.timeZoneId());
        }

        if (typeof value === 'string') {
            try {
                return Temporal.ZonedDateTime.from(value);
            } catch {
                // Not a zoned date-time string; try the next representation.
            }

            try {
                return Temporal.Instant.from(value).toZonedDateTimeISO(Temporal.Now.timeZoneId());
            } catch {
                // Not an instant string; try the next representation.
            }

            try {
                return Temporal.PlainDateTime.from(value).toZonedDateTime(Temporal.Now.timeZoneId());
            } catch {
                // Not a plain date-time string; fall through to the invalid result.
            }
        }

        return null;
    },

    _formatDifference = (begin, end) => {
        const beginDayOfMonth = begin.day,
            parts = [];

        let dayDifference = end.day - beginDayOfMonth,
            hourDifference = end.hour - begin.hour,
            millisecondDifference = end.millisecond - begin.millisecond,
            minuteDifference = end.minute - begin.minute,
            monthDifference = end.month - begin.month,
            secondDifference = end.second - begin.second,
            yearDifference = end.year - begin.year;

        if (millisecondDifference < 0) {
            millisecondDifference += 1000;
            secondDifference -= 1;
        }

        if (secondDifference < 0) {
            secondDifference += 60;
            minuteDifference -= 1;
        }

        if (minuteDifference < 0) {
            minuteDifference += 60;
            hourDifference -= 1;
        }

        if (hourDifference < 0) {
            hourDifference += 24;
            dayDifference -= 1;
        }

        if (dayDifference < 0) {
            const previousMonthDayCount = Temporal.PlainYearMonth.from({
                month: end.month,
                year: end.year
            }).subtract({
                months: 1
            }).daysInMonth;

            if (previousMonthDayCount < beginDayOfMonth) {
                dayDifference += beginDayOfMonth;
            } else {
                dayDifference += previousMonthDayCount;
            }

            monthDifference -= 1;
        }

        if (monthDifference < 0) {
            monthDifference += 12;
            yearDifference -= 1;
        }

        switch (yearDifference) {
            case 0:
                break;
            case 1:
                parts.push('1 year');

                break;
            default:
                parts.push(yearDifference, 'years');
        }

        switch (monthDifference) {
            case 0:
                break;
            case 1:
                parts.push('1 month');

                break;
            default:
                parts.push(monthDifference, 'months');
        }

        switch (dayDifference) {
            case 0:
                break;
            case 1:
                parts.push('1 day');

                break;
            default:
                parts.push(dayDifference, 'days');
        }

        switch (hourDifference) {
            case 0:
                break;
            case 1:
                parts.push('1 hour');

                break;
            default:
                parts.push(hourDifference, 'hours');
        }

        switch (minuteDifference) {
            case 0:
                break;
            case 1:
                parts.push('1 minute');

                break;
            default:
                parts.push(minuteDifference, 'minutes');
        }

        if (millisecondDifference >= 100) {
            parts.push(`${secondDifference}.${millisecondDifference} seconds`);
        } else if (millisecondDifference >= 10) {
            parts.push(`${secondDifference}.0${millisecondDifference} seconds`);
        } else {
            parts.push(`${secondDifference}.00${millisecondDifference} seconds`);
        }

        return parts.join(' ');
    },

    _durationToString = ({
        beginTime,
        duration,
        endTime
    }) => {
        const beginTimeProvided = !!beginTime || beginTime === 0,
            endTimeProvided = !!endTime || endTime === 0;

        let begin,
            durationIsAbsent = false,
            end,
            neutralizeDaylightSavingTime = false,
            temporalDuration = null;

        switch (typeof duration) {
            case 'number':
                try {
                    temporalDuration = Temporal.Duration.from({
                        milliseconds: Math.floor(duration)
                    });
                } catch {
                    throw _Error({
                        message: 'Invalid duration',
                        name: 'ArgumentError'
                    });
                }

                break;
            case 'object':
                if (duration === null) {
                    durationIsAbsent = true;
                } else if (duration instanceof Temporal.Duration) {
                    temporalDuration = duration;
                } else {
                    try {
                        temporalDuration = Temporal.Duration.from(duration);
                    } catch {
                        throw _Error({
                            message: 'Invalid duration',
                            name: 'ArgumentError'
                        });
                    }
                }

                break;
            case 'string': {
                const numericDuration = +duration;

                if (Number.isNaN(numericDuration)) {
                    try {
                        temporalDuration = Temporal.Duration.from(duration);
                    } catch {
                        throw _Error({
                            message: 'Invalid duration',
                            name: 'ArgumentError'
                        });
                    }
                } else {
                    temporalDuration = Temporal.Duration.from({
                        milliseconds: Math.floor(numericDuration)
                    });
                }

                break;
            }
            case 'undefined':
                durationIsAbsent = true;

                break;
            default:
                throw _Error({
                    message: 'Invalid duration',
                    name: 'ArgumentError'
                });
        }

        if (durationIsAbsent) {
            neutralizeDaylightSavingTime = true;

            if (beginTimeProvided) {
                begin = _toZonedDateTime(beginTime);

                if (!begin) {
                    throw _Error({
                        message: 'Invalid beginTime',
                        name: 'ArgumentError'
                    });
                }

                if (endTimeProvided) {
                    end = _toZonedDateTime(endTime);

                    if (!end) {
                        throw _Error({
                            message: 'Invalid endTime',
                            name: 'ArgumentError'
                        });
                    }
                } else {
                    end = Temporal.Now.zonedDateTimeISO();
                }
            } else if (endTimeProvided) {
                end = _toZonedDateTime(endTime);

                if (!end) {
                    throw _Error({
                        message: 'Invalid endTime',
                        name: 'ArgumentError'
                    });
                }

                begin = Temporal.Now.zonedDateTimeISO();
            } else {
                throw _Error({
                    message: 'Missing arguments',
                    name: 'ArgumentError'
                });
            }
        } else if (temporalDuration.blank) {
            return '0.000 seconds';
        } else if (beginTimeProvided) {
            begin = _toZonedDateTime(beginTime);

            if (!begin) {
                throw _Error({
                    message: 'Invalid beginTime',
                    name: 'ArgumentError'
                });
            }

            end = begin.add(temporalDuration);
        } else if (endTimeProvided) {
            end = _toZonedDateTime(endTime);

            if (!end) {
                throw _Error({
                    message: 'Invalid endTime',
                    name: 'ArgumentError'
                });
            }

            begin = end.subtract(temporalDuration);
        } else {
            end = Temporal.Now.zonedDateTimeISO();
            begin = end.subtract(temporalDuration);
        }

        if (neutralizeDaylightSavingTime) {
            end = end.add({
                nanoseconds: begin.offsetNanoseconds - end.offsetNanoseconds
            });
        }

        switch (Temporal.ZonedDateTime.compare(begin, end)) {
            case 0:
                return '0.000 seconds';
            case 1:
                [
                    begin,
                    end
                ] = [
                    end,
                    begin
                ];

                break;
            default:
                break;
        }

        return _formatDifference(begin, end);
    };

export default _durationToString;
