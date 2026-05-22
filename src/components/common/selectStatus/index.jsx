import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { STATUS_TYPE } from 'src/utils/Constants'

const SelectStatus = props => {
  // ** Custom hooks
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Props
  const { value = STATUS_TYPE.ACTIVE.value, label = commonEntitiesTranslation?.status, onChange } = props

  return (
    <FormControl fullWidth>
      <InputLabel>{label}</InputLabel>
      <Select
        label={label}
        value={value}
        onChange={e => {
          if (onChange) {
            onChange(e)
          }
        }}
      >
        {Object.values(STATUS_TYPE).map(eachItem => (
          <MenuItem key={eachItem.key} value={eachItem.value}>
            {eachItem.display}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default SelectStatus
