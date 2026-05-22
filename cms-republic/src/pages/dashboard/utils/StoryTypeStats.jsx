import { Chip, Stack } from '@mui/material'

const StoryTypeStats = props => {
  const { title, count } = props

  return (
    <Stack flexDirection={'row'} alignItems={'center'} gap={5}>
      {title}
      {count !== undefined && (
        <Chip
          variant='outlined'
          color='error'
          label={count?.toLocaleString()}
          sx={{ mt: '0px !important', fontWeight: 700 }}
        />
      )}
    </Stack>
  )
}

export default StoryTypeStats
