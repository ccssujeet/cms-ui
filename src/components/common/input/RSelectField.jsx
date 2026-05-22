import React from 'react'
import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material'
import { Controller } from 'react-hook-form'

function RSelectField({ value: customValue, onValueChange, name, label, control, rules, error, errorMessage, options, isMulti = false, showRemoveOption = false }) {
  return (
    <FormControl fullWidth error={error}>
      <InputLabel id={`${name}-label`}>{label} {isMulti}</InputLabel>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange, ...restProps } }) => (
          <>
            <Select
              value={customValue ?? value}
              onChange={(event) => {
                onChange(event)
                if (onValueChange) {
                  onValueChange(event)
                }
              }}
              multiple={isMulti}
              labelId={`${name}-label`}
              label={label}
              {...restProps}
            >
              {
                showRemoveOption && <MenuItem value={null}>
                  {'Clear Selection'}
                </MenuItem>
              }

              {options?.map((option, index) => (
                <MenuItem key={index} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {error && <FormHelperText>{errorMessage}</FormHelperText>}
          </>
        )}
      />
    </FormControl>
  )
}

export default RSelectField
