import React from 'react';
import DraggableTagList from '../../DraggableTagList/DraggableTagList';
import { Grid, IconButton } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import UpsertExtraTagsModal from 'src/components/writingStory/write/upsertExtraTagsModal';
import { useSeoFooterTemplate } from './useSeoFooterTemplate';

const SeoFooterTemplate = props => {
    const { handleUpsertTags ,id} = props;

    const {
        extraTagsModalVisibility,
        mode,
        classes,

        onExtraTagsModalOpen,
        onExtraTagsModalClose,

        extraTags,
        setExtraTags,

        selectedExtraTag,
        onExtraTagsDragEnd,
        onExtraTagEdit,
        onExtraTagDelete,
    } = useSeoFooterTemplate(props);

    return (
        <Grid xs={12} alignItems="center" display="flex" flexDirection="row" gap={2}>
            <DraggableTagList
                extraTags={extraTags}
                onExtraTagsDragEnd={onExtraTagsDragEnd}
                onExtraTagEdit={onExtraTagEdit}
                onExtraTagDelete={onExtraTagDelete}
                classes={classes}
            />
            <IconButton
                size="large"
                color="primary"
                onClick={onExtraTagsModalOpen}
            >
                <AddCircleIcon fontSize="large" />
            </IconButton>
            <UpsertExtraTagsModal
                open={extraTagsModalVisibility}
                mode={mode}
                id={id}
                handleClose={onExtraTagsModalClose}
                extraTags={extraTags}
                setExtraTags={setExtraTags}
                handleUpsertTags={handleUpsertTags}
                selectedExtraTag={selectedExtraTag}
            />
        </Grid>
    );
};

export default SeoFooterTemplate;
