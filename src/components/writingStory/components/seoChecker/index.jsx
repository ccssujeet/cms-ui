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
import { IconButton, Tab } from '@mui/material';
import PlagiarismDetail from '../plagiarismDetail';
import RelatedKeyword from '../relatedKeyword';


const SeoChecker = (props) => {

    const { storyId, seoCheckerMode, setSeoCheckerMode, seoCheckerModeType, setSeoCheckerModeType } = props;

    // const [open, setOpen] = useState(true);
    // const [activeTab, setActiveTab] = useState(null);


    const toggleDrawer = (newOpen) => () => {
        setSeoCheckerMode(newOpen);
    };

    const handleChange = (event, newValue) => {
        setSeoCheckerModeType(newValue);
    }

    const DrawerList = (
        <Box sx={{ width: 400 }} >
            <Button
                onClick={() => setSeoCheckerMode(false)}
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
            <TabContext value={seoCheckerModeType}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <TabList onChange={handleChange} aria-label="lab API tabs example">
                        <Tab label="Content" value="PLAGIARISM" />
                        <Tab label="Keyword" value="KEYWORD" />
                    </TabList>
                </Box>
                <TabPanel value="PLAGIARISM"><PlagiarismDetail storyId={storyId} /></TabPanel>
                <TabPanel value="KEYWORD"><RelatedKeyword storyId={storyId} /> </TabPanel>
            </TabContext>
        </Box>
    );

    return (
        <div>
            <Drawer open={seoCheckerMode} anchor='right' onClose={toggleDrawer(false)}>
                {DrawerList}
            </Drawer>
        </div>
    )
}

export default SeoChecker