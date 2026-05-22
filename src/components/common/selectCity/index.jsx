import { FormControl, FormHelperText, Autocomplete, TextField } from '@mui/material'
import { Controller } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { CITIES } from 'src/utils/Constants'

const SelectCity = props => {
  const commonFieldTranslation = useTranslation(MODULE.commonEntities)

  const {
    control,
    errors,
    name,
    rules,
    label = commonFieldTranslation?.selectCity,
    onChangeHandler,
    selectedState
  } = props

  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange } }) => (
          <Autocomplete
            fullWidth
            disabled={!selectedState}
            value={value || null}
            options={CITIES[selectedState]}
            getOptionLabel={cityTitle =>
              CITIES[selectedState]?.find(eachCityTitle => eachCityTitle === cityTitle) ?? ''
            }
            renderOption={(props, cityTitle) => {
              const city = CITIES[selectedState]?.find(eachCityTitle => eachCityTitle === cityTitle)

              return (
                <li {...props} key={city}>
                  {city}
                </li>
              )
            }}
            renderInput={params => <TextField {...params} error={Boolean(errors?.[name])} label={label} />}
            onChange={(_, city) => {
              onChange(city)
              if (onChangeHandler) {
                onChangeHandler(city)
              }
            }}
          />
        )}
      />
      {errors?.[name] && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
    </FormControl>
  )
}

export default SelectCity
