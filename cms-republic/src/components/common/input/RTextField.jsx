import React from 'react'
import { Controller } from 'react-hook-form'
import { FormControl, TextField, FormHelperText } from '@mui/material'

function RTextField({ name, label, value: customValue, control, errors, rules, type = 'text', onValueChange, disabled = false }) {
  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <TextField
            type={type}
            disabled={disabled}
            value={customValue ?? value}
            label={label}
            onPaste={(event) => {
              if (onValueChange) {
                onValueChange(event)
              }
            }}
            onChange={(event) => {
              if (onValueChange) {
                onValueChange(event)
              }
              onChange(event)
            }} error={Boolean(errors[name])}
          />
        )}
      />
      {errors[name] && (
        <FormHelperText sx={{ color: 'error.main' }}>{errors[name].message || 'This field is required'}</FormHelperText>
      )}
    </FormControl>
  )
}

export default RTextField
