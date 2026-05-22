import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import useCommentModal from './useCommentModal'
import { CommentList } from './Comment'
import { isNonEmptyArray } from 'src/utils'
import RepublicSpinner from 'src/components/common/spinner'

const CommentModal = props => {
  const { mode, storyDetails } = props

  const {
    loading,
    hierarchicalData,

    commentModalCloseHandler,
    swtichToggleHandler,

    performSaveComment,
    onUpdateHandler,
    onEditHandler,
    toggleUserStatus,

    selectedComment
  } = useCommentModal(props)

  return (
    <>
      <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={commentModalCloseHandler}>
        <DialogTitle>
          {`${storyDetails?.small_heading} / ${mode?.display ?? ''} Comments`}
          <IconButton
            size='small'
            onClick={commentModalCloseHandler}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          {isNonEmptyArray(hierarchicalData) ? (
            <CommentList
              comments={hierarchicalData}
              swtichToggleHandler={swtichToggleHandler}
              selectedComment={selectedComment}
              onEditHandler={onEditHandler}
              onUpdateHandler={onUpdateHandler}
              performSaveComment={performSaveComment}
              toggleUserStatus={toggleUserStatus}
            />
          ) : (
            <>
              <Box
                width={'100%'}
                height={'100%'}
                display={'flex'}
                p={40}
                alignItems={'center'}
                justifyContent={'center'}
              >
                <Typography textAlign={'center'} variant='h6'>
                  {loading ? `Loading...` : `At this time, there are no comments available for the story.`}
                </Typography>
              </Box>
            </>
          )}
          <RepublicSpinner open={loading} />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default CommentModal
