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
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { GET_RELATED_KEYWORD } from '../../../../services/http/EndPoints';
import { getApiCall } from 'src/services/http/HttpClient';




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
                {rows?.map((row, rowIndex) => (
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

const RelatedKeyword = ({ storyId, keywordValue }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);
    const [keyword, setKeyword] = useState(keywordValue || '');
    const [country, setCountry] = useState('in');


    useEffect(() => {
        if (storyId, keyword) {
            getRelatedKeywords(storyId);
        }
    }, [storyId]);

    const getRelatedKeywords = (storyId, keyword, country, recheck = false) => {
        
        setLoading(true);
        
        const responseHandler = {
            onResponseSuccess(response) {
                setData(prev => {
                    const newData = [...prev, ...response.data];
                    const uniqueData = newData?.filter((item, index) => newData?.findIndex((i) => i.keyword === item.keyword) === index);
                    
                    return uniqueData;
                });
                setLoading(false);
            },
            onResponseFailed() {
                setLoading(false);
            },
            onResponseError() {
                setLoading(false);
            }
        };
        getApiCall(GET_RELATED_KEYWORD(storyId, keyword, country, recheck), responseHandler);
    };

    const handleSubmit = () => {
        getRelatedKeywords(storyId, keyword, country, true);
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
            <Grid container spacing={2} alignItems="center">
                <Grid item xs={7}>
                    <FormControl variant="outlined" sx={10}>
                        <TextField
                            id="keyword-input"
                            label="Keyword"
                            variant="outlined"
                            placeholder="Enter keyword"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                        />
                    </FormControl>
                </Grid>

                <Grid item xs={2}>
                    <FormControl variant="outlined" sx={2}>
                        <InputLabel id="country-select-label">Country</InputLabel>
                        <Select
                            labelId="country-select-label"
                            id="country-select"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            label="Country"
                        >
                            <MenuItem value="in">India</MenuItem>
                            <MenuItem value="us">US</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12}>
                    <Button fullWidth variant="contained" color="primary" onClick={handleSubmit}>
                        SUBMIT
                    </Button>
                </Grid>
            </Grid>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6">Related Keywords: </Typography>

            <DataTable
                columns={['Keyword', 'Difficulty', 'Weight']}
                rows={data?.map((source) => ({
                    keyword: source.keyword,
                    weight: source.weight,
                    difficulty: `${source.difficulty}`,
                }))}
            />
        </Box>
    );
};

export default RelatedKeyword;
