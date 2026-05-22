import React from 'react'
import { FormControl, TextField, FormHelperText } from '@mui/material'
import { Controller } from 'react-hook-form'

const RMultilineTextField = ({ name, label, control, rules, errors, maxLength = 0, rows = 2 }) => {
  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field }) => (
          <TextField
            {...field}
            rows={rows}
            multiline
            label={label}
            
            // inputProps={{ maxLength }}
            error={Boolean(errors[name])}
            aria-describedby={`${name}-helper-text`}
          />
        )}
      />
      {errors[name] && (
        <FormHelperText sx={{ color: 'error.main' }} id={`${name}-helper-text`}>
          {errors[name].message}
        </FormHelperText>
      )}
    </FormControl>
  )
}

export default RMultilineTextField
