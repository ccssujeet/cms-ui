import { FormControl, InputLabel, MenuItem, Select } from '@mui/material'
import { CATEGORY_TYPE } from 'src/components/categoryManager/list/Constants'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'

const SelectCategoryLevel = props => {
  // ** Custom hook
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Props
  const { value, label = commonEntitiesTranslation?.categoryLevel, onChange } = props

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
        {Object.values(CATEGORY_TYPE)
          .filter(eachCategory => eachCategory.visibility)
          .map(category => (
            <MenuItem key={category.level} value={category.level}>
              {category.display}
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  )
}

export default SelectCategoryLevel
