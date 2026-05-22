// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack, Chip, Typography } from '@mui/material'
import { isNonEmptyArray } from 'src/utils'

const TrendingBar = props => {
  const { list = [], icon = <Icon icon='line-md:edit-twotone' />, onClick = () => {} } = props

  return (
    <Stack direction={'row'} alignItems={'center'} padding={3} overflow={'auto'} justifyContent={'start'} gap={4}>
      <Typography sx={{ color: 'red', fontWeight: '600' }}>Trending/</Typography>
      {isNonEmptyArray(list) &&
        list.map((trendingBar, index) => {
          return (
            <Chip
              key={index}
              label={trendingBar?.keyword}
              sx={{ fontSize: 18, p: 5, color: 'red' }}
              onDelete={() => {
                onClick(trendingBar)
              }}
              deleteIcon={icon}
            />
          )
        })}
    </Stack>
  )
}

export default TrendingBar
