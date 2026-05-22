import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Box,
    Divider,
    Grid,
    Card,
    CardContent,
    CircularProgress,
    Button,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { GET_STORY_SEO_PLAGIARISM_SCORE } from '../../../../services/http/EndPoints';
import { getApiCall } from 'src/services/http/HttpClient';

// Reusable component for Percentage Cards
const PercentageCard = ({ title, value, color }) => (
    <Card>
        <CardContent>
            <Typography variant="h6" align="center" color="primary">
                {title}
            </Typography>
            <Typography variant="h4" align="center" color={color}>
                {value}%
            </Typography>
        </CardContent>
    </Card>
);

// Reusable component for Tables
const DataTable = ({ columns, rows }) => (
    <TableContainer component={Paper}>
        <Table>
            <TableHead>
                <TableRow>
                    {columns.map((column, index) => (
                        <TableCell key={index}>{column}</TableCell>
                    ))}
                </TableRow>
            </TableHead>
            <TableBody>
                {rows.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        {Object.values(row).map((value, cellIndex) => (
                            <TableCell key={cellIndex}>
                                {typeof value === 'string' && value.startsWith('http') ? (
                                    <a href={value} target="_blank" rel="noopener noreferrer">
                                        {value}
                                    </a>
                                ) : (
                                    value
                                )}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    </TableContainer>
);

const PlagiarismDetail = ({ storyId }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState({});

    useEffect(() => {
        if (storyId) {
            getSeoPlagiarismDetail(storyId);
        }
    }, [storyId]);

    const getSeoPlagiarismDetail = (storyId, recheck = false) => {
        setLoading(true);
        
        const responseHandler = {
            onResponseSuccess(response) {
                setData(response?.data);
                setLoading(false);
            },
            onResponseFailed() {
                setLoading(false);
            },
            onResponseError() {
                setLoading(false);
            }
        };
        getApiCall(GET_STORY_SEO_PLAGIARISM_SCORE(storyId, recheck), responseHandler);
    };

    const handleRecheck = () => {
        getSeoPlagiarismDetail(storyId, true);
    };

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" height={300}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box p={1}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Button variant="contained" color="primary" onClick={handleRecheck}>
                    Recheck
                </Button>
                <Typography variant="h6">Recheck Count: {data?.reCheckCount}</Typography>
            </Box>

            {data?.result && (
                <>
                    <Grid container spacing={3} justifyContent="center" sx={{ marginBottom: 3 }}>
                        <Grid item xs={6}>
                            <PercentageCard
                                title="Plagiarism Percentage"
                                value={data?.result?.plagPercent}
                                color="error"
                            />
                        </Grid>
                        <Grid item xs={6}>
                            <PercentageCard
                                title="Unique Percentage"
                                value={data?.result?.uniquePercent}
                                color="success"
                            />
                        </Grid>
                    </Grid>

                    <Divider style={{ margin: '20px 0' }} />

                    <Typography variant="h5" gutterBottom>Sources</Typography>
                    <DataTable
                        columns={['Link', 'Count', 'Percent']}
                        rows={data?.result?.sources.map((source) => ({
                            link: source.link,
                            count: source.count,
                            percent: `${source.percent}%`,
                        }))}
                    />

                    <Divider style={{ margin: '20px 0' }} />

                    <Typography variant="h5" gutterBottom>Details</Typography>
                    <DataTable
                        columns={['Match Result']}
                        rows={data?.result?.details.map((detail) => ({
                            query: detail.query,
                        }))}
                    />
                </>
            )}
        </Box>
    );
};

export default PlagiarismDetail;
