import { Card, CardContent, Chip, Grid, IconButton, TextField, Tooltip, Typography } from '@mui/material'
import SwitchesCustomized from 'src/components/common/switcher'
import { COMMENT_TYPE } from 'src/utils/Constants'
import EditIcon from '@mui/icons-material/Edit'
import DoneIcon from '@mui/icons-material/Done'
import LockPersonIcon from '@mui/icons-material/LockPerson'
import LockOpenIcon from '@mui/icons-material/LockOpen'

export const CommentList = props => {
  const {
    comments,
    swtichToggleHandler = () => {},

    onEditHandler = () => {},
    onUpdateHandler = () => {},
    performSaveComment = () => {},
    toggleUserStatus = () => {},

    disabled = false,

    label,
    color,

    selectedComment
  } = props

  return (
    <ul>
      {comments.map(comment => {
        const userBlocked = comment?.userInfo?.isBlocked
        const ToggleLockIcon = userBlocked ? LockOpenIcon : LockPersonIcon

        return (
          <Card key={comment._id}>
            <CardContent sx={{ borderBottom: '1px solid red' }}>
              <Grid
                container
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <Grid item xs={8}>
                  <Typography
                    fontSize={16}
                    fontWeight={600}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    Comment:
                    {selectedComment?._id === comment._id ? (
                      <TextField
                        onChange={event => {
                          onUpdateHandler(event.currentTarget.value)
                        }}
                        value={selectedComment.comment}
                        placeholder='Write a comment...'
                      />
                    ) : (
                      <Typography
                        fontSize={16}
                        fontWeight={400}
                      >
                        {comment.comment}
                      </Typography>
                    )}
                  </Typography>
                </Grid>
                <Grid item xs={0.5}>
                  <SwitchesCustomized
                    status={COMMENT_TYPE?.[comment?.status]}
                    disabled={disabled}
                    checked={COMMENT_TYPE?.[comment?.status]?.checked}
                    handleOnChange={checked => {
                      swtichToggleHandler(comment._id, checked)
                    }}
                  />
                </Grid>
                <Grid item xs={1}>
                  {selectedComment?._id === comment._id ? (
                    <IconButton>
                      <DoneIcon
                        onClick={() => {
                          performSaveComment(selectedComment)
                        }}
                      />
                    </IconButton>
                  ) : (
                    <IconButton>
                      <EditIcon
                        onClick={() => {
                          onEditHandler(comment)
                        }}
                      />
                    </IconButton>
                  )}
                </Grid>
                <Grid item xs={2}>
                  <Chip
                    sx={{ width: '100%' }}
                    label={label ?? COMMENT_TYPE?.[comment?.status]?.display}
                    color={color ?? COMMENT_TYPE?.[comment?.status]?.color}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography
                    fontSize={16}
                    fontWeight={600}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                  >
                    Commented by:
                    <Typography
                      fontSize={16}
                      fontWeight={400}
                      style={{
                        textDecoration: userBlocked ? 'line-through' : '',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                    >
                      {comment?.userInfo?.email}{' '}
                      <Tooltip title={userBlocked ? 'Unblock this user' : 'Block this user'} placement='top'>
                        <IconButton>
                          <ToggleLockIcon
                            style={{
                              color: `${userBlocked ? '' : 'red'}`
                            }}
                            onClick={() => {
                              toggleUserStatus(comment)
                            }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Typography>
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>

            {comment.children && (
              <CommentList
                disabled={COMMENT_TYPE?.[comment?.status]?.disabled.value}
                label={COMMENT_TYPE?.[comment?.status]?.disabled.display}
                color={COMMENT_TYPE?.[comment?.status]?.disabled.color}
                comments={comment.children}
                selectedComment={selectedComment}
                swtichToggleHandler={swtichToggleHandler}
                onUpdateHandler={onUpdateHandler}
                onEditHandler={onEditHandler}
                performSaveComment={performSaveComment}
                toggleUserStatus={toggleUserStatus}
              />
            )}
          </Card>
        )
      })}
    </ul>
  )
}
