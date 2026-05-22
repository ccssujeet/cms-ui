import * as React from 'react';
import { Box, TextField, Button, IconButton, FormControl, InputLabel, Select, MenuItem, Grid } from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Icon } from '@iconify/react';
import { startOfDay, endOfDay, subDays, subHours } from 'date-fns';

const quickRanges = {
    none: null,
    oneHour: [subHours(new Date(), 1), new Date()],
    twoHours: [subHours(new Date(), 2), new Date()],
    threeHours: [subHours(new Date(), 3), new Date()],
    fourHours: [subHours(new Date(), 4), new Date()],
    fiveHours: [subHours(new Date(), 5), new Date()],
    sixHours: [subHours(new Date(), 6), new Date()], today: [startOfDay(new Date()), endOfDay(new Date())],
    yesterday: [startOfDay(subDays(new Date(), 1)), endOfDay(subDays(new Date(), 1))],
    last7: [subDays(new Date(), 6), new Date()],
    last30: [subDays(new Date(), 29), new Date()],
};

const DateTimeRangePicker = ({
    startDate,
    endDate,
    onChange,
    minDate = null,
    maxDate = null,
    onSearch
}) => {
    const [start, setStart] = React.useState(startDate);
    const [end, setEnd] = React.useState(endDate);
    const [error, setError] = React.useState('');
    const [quickRange, setQuickRange] = React.useState('none');

    React.useEffect(() => {
        if (start && end && start > end) {
            setEnd(start);
            onChange([start, start]);
        } else {
            validateDates(start, end);
        }
    }, [start, end]);

    const validateDates = (start, end) => {
        if (!start || !end) {
            setError('');

            return;
        }

        if (start > end) {
            setError('Start date/time must be before end date/time');
        } else {
            setError('');
            onChange([start, end]);
        }
    };

    const handleQuickRangeChange = (e) => {
        const selected = e.target.value;
        setQuickRange(selected);
        if (selected !== 'none') {
            const [qStart, qEnd] = quickRanges[selected];
            setStart(qStart);
            setEnd(qEnd);
            onChange([qStart, qEnd]);
        }
    };

    const handleReset = () => {
        const startDateTime = new Date();
        startDateTime.setHours(0, 0, 0, 0);

        const endDateTime = new Date();

        setStart(startDateTime);
        setEnd(endDateTime);
        setError('');
        setQuickRange('none');

        onChange([startDateTime, endDateTime]);
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} sm={2.5}>
                    <FormControl fullWidth>
                        <InputLabel>Quick Range</InputLabel>
                        <Select
                            value={quickRange}
                            label="Quick Range"
                            onChange={handleQuickRangeChange}
                            fullWidth
                        >
                            <MenuItem value="none">Custom</MenuItem>
                            <MenuItem value="oneHour">Last 1 Hour</MenuItem>
                            <MenuItem value="twoHours">Last 2 Hours</MenuItem>
                            <MenuItem value="threeHours">Last 3 Hours</MenuItem>
                            <MenuItem value="fourHours">Last 4 Hours</MenuItem>
                            <MenuItem value="fiveHours">Last 5 Hours</MenuItem>
                            <MenuItem value="sixHours">Last 6 Hours</MenuItem>
                            <MenuItem value="today">Today</MenuItem>
                            <MenuItem value="yesterday">Yesterday</MenuItem>
                            <MenuItem value="last7">Last 7 Days</MenuItem>
                            <MenuItem value="last30">Last 30 Days</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} sm={2.5}>

                    <DateTimePicker
                        label="Start Date & Time"
                        value={start}
                        onChange={setStart}
                        minDateTime={minDate}
                        maxDateTime={maxDate || new Date()}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                error={!!error}
                                helperText={error || ''}
                            />
                        )}
                    />
                </Grid>
                <Grid item xs={12} sm={2.5}>
                    <DateTimePicker
                        label="End Date & Time"
                        value={end}
                        onChange={setEnd}
                        minDateTime={start || minDate}
                        maxDateTime={maxDate || new Date()}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                fullWidth
                                error={!!error}
                                helperText={error || ''}
                            />
                        )}
                    />
                </Grid>
                <Grid item xs={12} sm={1.5} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    Reset
                    <IconButton size='medium' onClick={handleReset}>
                        <Icon icon='bx:reset' />
                    </IconButton>
                </Grid>
                <Grid item xs={12} sm={1.5} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    Search
                    <IconButton size='medium' onClick={onSearch}>
                        <Icon icon='gala:search' />
                    </IconButton>
                </Grid>
            </Grid>
        </LocalizationProvider>
    );
};

export default DateTimeRangePicker;