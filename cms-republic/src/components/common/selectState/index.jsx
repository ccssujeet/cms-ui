import { FormControl, FormHelperText, Autocomplete, TextField } from '@mui/material'
import { Controller } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { STATES } from 'src/utils/Constants'

const SelectState = props => {
  const commonFieldTranslation = useTranslation(MODULE.commonEntities)

  const { control, errors, name, rules, label = commonFieldTranslation?.selectState, onChangeHandler } = props

  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <Autocomplete
            fullWidth
            value={value || null}
            options={Object.values(STATES)}
            getOptionLabel={stateTitle =>
              Object.values(STATES)?.find(eachStateTitle => eachStateTitle === stateTitle) ?? ''
            }
            renderOption={(props, stateTitle) => {
              const stateName = Object.values(STATES)?.find(eachStateTitle => eachStateTitle === stateTitle)

              return (
                <li {...props} key={stateName}>
                  {stateName}
                </li>
              )
            }}
            renderInput={params => <TextField {...params} error={Boolean(errors?.[name])} label={label} />}
            onChange={(_, state) => {
              onChange(state)
              if (onChangeHandler) {
                onChangeHandler(state)
              }
            }}
          />
        )}
      />
      {errors?.[name] && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
    </FormControl>
  )
}

export default SelectState
