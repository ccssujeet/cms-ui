import {
  FormControl,
  FormHelperText,
  Autocomplete,
  TextField,
  Checkbox,
  Paper,
  Box,
  FormControlLabel,
  Divider
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import { isNonEmptyArray } from 'src/utils'

const SelectPlatform = props => {
  const commonFieldTranslation = useTranslation(MODULE.commonEntities)

  const {
    name,
    control,
    rules,
    errors,
    label = commonFieldTranslation?.selectPlatform,
    onChangeHandler,
    options = [],
    handleToggleSelectAll,
    checkedSelectAll,
    ...restProps
  } = props

  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field: { value, onChange } }) => {
          return (
            <Autocomplete
              fullWidth
              {...restProps}
              value={value || []}
              disableCloseOnSelect
              options={options?.map(eachItem => eachItem?.key)}
              getOptionLabel={selectedKey => {
                const selectedPlatform = options?.find(eachItem => eachItem?.key === selectedKey)

                return selectedPlatform?.display || '-'
              }}
              renderOption={(props, selectedKey, { selected }) => {
                const selectedPlatform = options?.find(eachItem => eachItem?.key === selectedKey)

                return (
                  <li {...props} key={selectedKey}>
                    {restProps?.multiple && (
                      <Checkbox
                        icon={<CheckBoxOutlineBlankIcon fontSize='small' />}
                        checkedIcon={<CheckBoxIcon fontSize='small' />}
                        style={{ marginRight: 8 }}
                        checked={selected}
                      />
                    )}

                    {selectedPlatform?.display || ''}
                  </li>
                )
              }}
              renderInput={params => <TextField {...params} error={Boolean(errors?.[name])} label={label} />}
              onChange={(_, platform) => {
                onChange(platform)
                if (onChangeHandler) {
                  onChangeHandler(platform)
                }
              }}
              PaperComponent={paperProps => {
                const { children, ...restPaperProps } = paperProps

                return (
                  <Paper {...restPaperProps}>
                    {restProps?.multiple && isNonEmptyArray(options) && (
                      <>
                        <Box
                          onMouseDown={e => e.preventDefault()} // prevent blur
                          pl={6}
                          py={2}
                        >
                          <FormControlLabel
                            onClick={e => {
                              e.preventDefault() // prevent blur
                              if (handleToggleSelectAll) {
                                handleToggleSelectAll(options?.map(eachItem => eachItem?.key))
                              }
                            }}
                            label='Select all'
                            control={<Checkbox checked={checkedSelectAll} />}
                          />
                        </Box>
                        <Divider />
                      </>
                    )}
                    {children}
                  </Paper>
                )
              }}
            />
          )
        }}
      />
      {errors?.[name] && <FormHelperText sx={{ color: 'error.main' }}>{errors?.[name]?.message}</FormHelperText>}
    </FormControl>
  )
}

export default SelectPlatform
