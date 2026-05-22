import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import {
    Box,
    Collapse,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from '@mui/material';
import { useState } from 'react';
import { isNonEmptyArray } from 'src/utils';

const AuthorRow = ({ user }) => {
    const [open, setOpen] = useState(false);

    const storyTypes = [
        'regular_count',
        'live-blog_count',
        'video_count',
        'gallery_count',
        'agency_count',
        'opinion_count',
        'deep-focus_count',
        'show_count',

        // 'short_count',
        'debate_count',
        'web-stories_count',
        'visual-stories_count',
    ];

    const getTotal = (statusKey) => {
        return storyTypes.reduce((acc, typeKey) => {
            acc += user?.[typeKey]?.[statusKey] || 0;

            return acc;
        }, 0);
    };

    return (
        <>
            <TableRow>
                <TableCell>
                    <IconButton size="small" onClick={() => setOpen(!open)}>
                        {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    </IconButton>
                </TableCell>
                <TableCell>{((user?.firstName ?? '') + ' ' + (user?.lastName ?? '')) || 'Author Name'}</TableCell>
                {storyTypes.map((typeKey) => (
                    <TableCell key={typeKey} align="right">
                        {user?.[typeKey]?.['published-stories'] || 0}
                    </TableCell>
                ))}
            </TableRow>

            <TableRow>
                <TableCell colSpan={15} sx={{ paddingBottom: 0, paddingTop: 0 }}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box sx={{ margin: 1 }}>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Status</TableCell>
                                        {storyTypes.map(type => (
                                            <TableCell key={type} align="right">
                                                {type.replace('_count', '').replace(/-/g, ' ')}
                                            </TableCell>
                                        ))}
                                        <TableCell align="right">Total</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {['pending-to-publish', 'draft', 'published-stories', 'scheduled-stories', 'other'].map(status => (
                                        <TableRow key={status}>
                                            <TableCell sx={{ textTransform: 'capitalize' }}>
                                                {status.replace(/-/g, ' ')}
                                            </TableCell>
                                            {storyTypes.map(type => (
                                                <TableCell key={type} align="right">
                                                    {user?.[type]?.[status] || 0}
                                                </TableCell>
                                            ))}
                                            <TableCell align="right">
                                                {getTotal(status)}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
};

const ReportRow = ({ row }) => {
    const [open, setOpen] = useState(false);
    const isTotalRow = row.category_name === 'Total';

    const storyTypes = [
        'regular_count',
        'live-blog_count',
        'video_count',
        'gallery_count',
        'agency_count',
        'opinion_count',
        'deep-focus_count',
        'show_count',

        // 'short_count',
        'debate_count',
        'web-stories_count',
        'visual-stories_count',
    ];

    return (
        <>
            <TableRow>
                <TableCell>
                    {(isNonEmptyArray(row?.users) && !isTotalRow) && (
                        <IconButton size="small" onClick={() => setOpen(!open)}>
                            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                        </IconButton>
                    )}
                </TableCell>
                <TableCell>{row.category_name}</TableCell>
                {storyTypes.map((typeKey) => (
                    <TableCell key={typeKey} align="right">
                        {row[typeKey] || 0}
                    </TableCell>
                ))}
            </TableRow>

            {!isTotalRow && (
                <TableRow>
                    <TableCell colSpan={15} sx={{ paddingBottom: 0, paddingTop: 0 }}>
                        <Collapse in={open} timeout="auto" unmountOnExit>
                            <Box sx={{ margin: 1 }}>
                                <Table size="small">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell />
                                            <TableCell>Author</TableCell>
                                            {storyTypes.map(type => (
                                                <TableCell key={type} align="right">
                                                    {type?.replace('_count', '').replace(/-/g, ' ')}
                                                </TableCell>
                                            ))}
                                            <TableCell align="right">Total</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {row?.users?.map((user, index) => (
                                            <AuthorRow key={index} user={user} />
                                        ))}
                                    </TableBody>
                                </Table>
                            </Box>
                        </Collapse>
                    </TableCell>
                </TableRow>
            )}
        </>
    );
};


export default ReportRow;
