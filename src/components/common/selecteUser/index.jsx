import { FormControl, FormHelperText } from '@mui/material'
import { Controller } from 'react-hook-form'

import AutocompleteUser from './AutocompleteUser'

const SelectUser = props => {
  const { name = '', control = '', rules = {}, errors = {}, ...restProps } = props

  return (
    <>
      {control ? (
        <FormControl fullWidth>
          <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field: { value, onChange } }) => (
              <AutocompleteUser value={value} onChangeHandler={onChange} {...props} />
            )}
          />
          {errors?.[name] && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.[name]?.message ?? 'This field is required'}
            </FormHelperText>
          )}
        </FormControl>
      ) : (
        <AutocompleteUser {...props} />
      )}
    </>
  )
}

export default SelectUser
