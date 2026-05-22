import { RepublicDialog } from 'src/components/common/republicDialog'

const StoryLockConfirmation = props => {
  const { setStoryLockConfirmationVisibility, ...restProps } = props

  return (
    <RepublicDialog
      {...restProps}
      title={'Story Lock Confirmation!'}
      positiveLabel='Yes'
      positiveProperties={{ disabled: false }}
      negativeLabel='No'
      handleNegative={() => {
        if (setStoryLockConfirmationVisibility) {
          setStoryLockConfirmationVisibility(false)
        }
      }}
      handleClose={() => {
        if (setStoryLockConfirmationVisibility) {
          setStoryLockConfirmationVisibility(false)
        }
      }}
      description={'This action will lock the story, preventing further edits by other users.'}
    />
  )
}

export default StoryLockConfirmation
