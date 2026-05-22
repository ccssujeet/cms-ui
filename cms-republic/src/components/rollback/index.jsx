import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { useState } from 'react';
import { TabContext, TabList, TabPanel } from '@mui/lab';
import Stack from '@mui/material/Stack'
import useRollbackToHistory from './useRollbackToHistory';
import { styled } from '@mui/material/styles';
import { Card, CardActions, CardContent, Paper, Typography } from '@mui/material';
import { getFormatedDate } from 'src/utils/Date';



const HistoryCard = ({ logInfo, onRestore, onViewDetail }) => {
    return (
        <Card sx={{ minWidth: 275, mb: 2 }}>
            <CardContent>
                <Typography variant="h6" component="div">
                    Updated By: {logInfo?.updatedBy?.firstName} {logInfo?.updatedBy?.lastName}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                    Updated At: {getFormatedDate(logInfo?.document?.updatedAt)}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" variant="contained" color="primary" onClick={onRestore}>
                    Restore
                </Button>
                <Button size="small" variant="contained" color="secondary" onClick={onViewDetail}>
                    View Log 
                </Button>
            </CardActions>
        </Card>
    );
};



const RollBackToHistory = (props) => {

    const {
        open,
        setOpen,
        toggleDrawer,
        
        historyLog,
        getHistoryLog,
        module,
        handleLoadMore,
        rollbackToHistory,
        hasMore,
        setHasMore,
        loadingMore,
        setLoadingMore, onViewDetail } = useRollbackToHistory(props);



    const DrawerList = (
        <Box sx={{ width: 400, p: 2 }} >
            <Button
                onClick={() => setOpen(false)}
                variant="contained"
                sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    zIndex: 1,
                    minWidth: '40px',
                    padding: 1,
                }}
            >
                X
            </Button>

            <Typography
                variant="h6"
                component="div"
                sx={{ mb: 2, textAlign: 'center', fontWeight: 'bold' }}
            >
                History
            </Typography>

            <Stack spacing={2}>
                <Stack spacing={2}>
                    {historyLog.map((logInfo, index) => (
                        <HistoryCard
                            logInfo={logInfo}
                            key={index}
                            onRestore={() => {
                                rollbackToHistory(logInfo._id)
                            }}
                            onViewDetail={() => {
                                onViewDetail(logInfo._id)
                            }}
                        />
                    ))}

                    {hasMore && (
                        <Button
                            onClick={handleLoadMore}
                            variant="outlined"
                            sx={{ alignSelf: 'center' }}
                            disabled={loadingMore}
                        >
                            {loadingMore ? 'Loading...' : 'Load More'}
                        </Button>
                    )}
                </Stack>
            </Stack>
        </Box>
    );

    return (
        <div>
            <Button
                size="small"
                variant="contained"
                color="primary"
                onClick={toggleDrawer(true)}
                sx={{
                    position: 'fixed',
                    right: -20,
                    top: '50%',             
                    zIndex: 10,
                    boxShadow: 3,
                    transform: 'rotate(90deg)',
                }}
            >
                History
            </Button>
            <Drawer open={open} anchor='right' onClose={toggleDrawer(false)}>
                {DrawerList}
            </Drawer>
        </div>
    )
}

export default RollBackToHistory