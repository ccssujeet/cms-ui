import { Box, FormControl, IconButton, TextField } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'

const SearchTextField = props => {
  // ** Custom hooks
  const searchTranslation = useTranslation(MODULE.commonEntities)?.search

  // ** Props
  const { clearSearch, placeholder = searchTranslation, ...restProps } = props

  return (
    <FormControl fullWidth>
      <TextField
        {...restProps}
        type='search'
        name='search'
        placeholder={placeholder}
        autoComplete='one-time-code'
        inputProps={{
          autoComplete: 'one-time-code'
        }}
        InputProps={{
          startAdornment: (
            <Box sx={{ mr: 2, display: 'flex' }}>
              <Icon icon='mdi:magnify' fontSize={20} />
            </Box>
          ),
          endAdornment: (
            <IconButton size='small' title='Clear' aria-label='Clear' onClick={clearSearch}>
              <Icon icon='mdi:close' fontSize={20} />
            </IconButton>
          )
        }}
        sx={{
          width: {
            xs: 1,
            sm: 'auto'
          },
          '& .MuiInputBase-root > svg': {
            mr: 2
          }
        }}
      />
    </FormControl>
  )
}

export default SearchTextField
