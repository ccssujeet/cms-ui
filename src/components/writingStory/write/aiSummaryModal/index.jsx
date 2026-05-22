import { Box, Button, Card, CardContent, CardHeader, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Grid, IconButton, List, ListItem, Typography } from "@mui/material"
import { useEffect } from "react"
import { DragDropContext, Draggable, Droppable } from "react-beautiful-dnd"
import Icon from 'src/@core/components/icon'
import { MODULE } from "src/translations/constants"
import { isNonEmptyArray } from "src/utils"
import { SAVE_MODE } from "src/utils/Constants"
import { CardStyle } from "../../utils"
import UpsertAISummaryModal from "./upsertAISummaryModal"

const AISummaryModal = (props) => {

    // ** Props
    const {
        loading,

        open,
        handleClose = () => { },
        aiSummaryDetails,
        setAiSummaryDetails,
        selectedAiSummary,

        storyWritingTranslation,

        aiSummaryModalVisibility,
        setAiSummaryModalVisibility,

        mode,
        setMode,

        onAiSummaryModalClose,

        onDragEndAiSummaryList,
        performGenerateAiSummary,

        classes,

        nextPageSaveAndContinue,

        onAiSummaryDetailEdit,
        onAiSummaryDetailDelete

    } = props

    const sectionTranslation = storyWritingTranslation?.section
    const actionsTranslation = storyWritingTranslation?.[MODULE.creation]?.action

    useEffect(() => {
        if (open && !isNonEmptyArray(aiSummaryDetails)) {
            performGenerateAiSummary()
        }
    }, [open])

    return (
        <>
            <Dialog
                open={open}
                maxWidth='xl'
                fullWidth
                onClose={() => {
                    handleClose()
                }}
                disableEnforceFocus
            >
                <DialogTitle>
                    AI Summary Point
                    <IconButton
                        size='small'
                        onClick={() => {
                            handleClose()
                        }}
                        sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
                    >
                        <Icon icon='mdi:close' />
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <Grid item xs={12}>
                        <Card sx={{ ...CardStyle, ...{ height: '80vh', overflow: 'auto' } }}>
                            <CardHeader
                                title={
                                    <Grid container alignItems="center" spacing={2}>
                                        <Grid item xs={3}>
                                            <Typography color="red" textTransform="uppercase" fontWeight={600} fontSize={21}>
                                                {sectionTranslation?.aiSummary?.title}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                }
                            />
                            <CardContent>
                                <Grid container spacing={5} justifyContent={'center'}>
                                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', gap: '20px' }}>
                                        <Button
                                            type='button'
                                            size='small'
                                            variant='outlined'
                                            onClick={() => {
                                                performGenerateAiSummary()
                                            }}
                                        >
                                            {actionsTranslation?.generateAiSummary}
                                        </Button>
                                        <Button
                                            type='button'
                                            size='small'
                                            variant='outlined'
                                            onClick={() => {
                                                setMode(SAVE_MODE.CREATE)
                                                setAiSummaryModalVisibility(true)
                                            }}
                                        >
                                            {actionsTranslation?.addAiSummary}
                                        </Button>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <List sx={{ width: '100%', bgcolor: 'background.paper' }}>
                                            <DragDropContext onDragEnd={onDragEndAiSummaryList}>
                                                <Droppable droppableId='droppable-list-anuj'>
                                                    {(provided) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.droppableProps}
                                                            style={{ width: '100%' }} // optional, just to ensure full width
                                                        >
                                                            {aiSummaryDetails?.map((aiSummaryPoint, index) => (
                                                                <Draggable
                                                                    key={aiSummaryPoint?.id ?? aiSummaryPoint?._id}
                                                                    draggableId={aiSummaryPoint?.id ?? aiSummaryPoint?._id}
                                                                    index={index}
                                                                >
                                                                    {(provided, snapshot) => (
                                                                        <div
                                                                            ref={provided.innerRef}
                                                                            {...provided.draggableProps}
                                                                            {...provided.dragHandleProps}
                                                                            className={snapshot.isDragging ? classes.draggingListItem : ''}
                                                                        >
                                                                            <ListItem
                                                                                dense
                                                                                sx={{
                                                                                    display: 'flex',
                                                                                    flexDirection: 'column',
                                                                                    alignItems: 'flex-start',
                                                                                    gap: 1.5,
                                                                                    borderBottom: '1px solid #e0e0e0',
                                                                                    paddingY: 2,
                                                                                    paddingX: 1,
                                                                                    backgroundColor: snapshot.isDragging ? '#f5f5f5' : 'background.paper',
                                                                                    borderRadius: 1,
                                                                                }}
                                                                            >
                                                                                <Box
                                                                                    sx={{
                                                                                        display: 'flex',
                                                                                        width: '100%',
                                                                                        justifyContent: 'space-between',
                                                                                        alignItems: 'flex-start',
                                                                                    }}
                                                                                >
                                                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                                                        <Icon icon="bi:dot" style={{ marginTop: 3 }} />
                                                                                        <Typography variant="h6" color="text.primary">
                                                                                            {aiSummaryPoint?.point}
                                                                                        </Typography>
                                                                                    </Box>

                                                                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                                                                        <Icon
                                                                                            icon="iconamoon:edit-light"
                                                                                            style={{ cursor: 'pointer' }}
                                                                                            onClick={() => onAiSummaryDetailEdit(index)}
                                                                                        />
                                                                                        <Icon
                                                                                            icon="ic:baseline-delete"
                                                                                            style={{ cursor: 'pointer' }}
                                                                                            onClick={() => onAiSummaryDetailDelete(index)}
                                                                                        />
                                                                                    </Box>
                                                                                </Box>
                                                                            </ListItem>

                                                                            <Divider variant="fullWidth" />
                                                                        </div>
                                                                    )}
                                                                </Draggable>
                                                            ))}
                                                            {provided.placeholder}
                                                        </div>
                                                    )}
                                                </Droppable>
                                            </DragDropContext>
                                        </List>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>

                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Grid container spacing={5} pt={3} display={'flex'} justifyContent={'end'}>
                        <Grid item xs={12} display={'flex'} justifyContent={"end"}>
                            <Button width="fit-content" variant='contained' color='success' onClick={nextPageSaveAndContinue}>
                                Review & Save
                            </Button>
                        </Grid>
                    </Grid>
                </DialogActions>
            </Dialog>

            <UpsertAISummaryModal
                open={aiSummaryModalVisibility}
                mode={mode}
                handleClose={onAiSummaryModalClose}
                aiSummaryDetails={aiSummaryDetails}
                setAiSummaryDetails={setAiSummaryDetails}
                selectedAiSummary={selectedAiSummary}
            />

        </>
    )
}

export default AISummaryModal