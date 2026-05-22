import { Autocomplete, Box, Checkbox, Divider, FormControl, FormControlLabel, Paper, TextField } from '@mui/material'
import { isNonEmptyArray } from 'src/utils'
import { USER_ROLE } from 'src/utils/Constants'
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { useMemo, useState, useEffect } from 'react';

const AutocompleteUser = props => {
  const {
    value = props?.multiple ? [] : '',
    label = '',
    name = '',
    onChangeHandler = () => { },
    errors = {},
    roleFilter = [],
    userList,
    ...restProps
  } = props

  const [selectAll, setSelectAll] = useState(false)

  // Filtered user options based on roleFilter
  const filteredUserIds = useMemo(() => {
    return userList
      ?.filter(eachUser => {
        if (isNonEmptyArray(roleFilter)) {
          return roleFilter.includes(eachUser.accountType)
        }
        
return true
      })
      ?.map(eachUser => eachUser?._id) ?? []
  }, [userList, roleFilter])

  // Update selectAll state based on current value
  useEffect(() => {
    if (props?.multiple) {
      const selectedIds = value || []
      const allSelected = filteredUserIds.length > 0 && filteredUserIds.every(id => selectedIds.includes(id))
      setSelectAll(allSelected)
    }
  }, [value, filteredUserIds, props?.multiple])

  const handleSelectAllToggle = () => {
    const newValue = selectAll ? [] : filteredUserIds
    setSelectAll(!selectAll)
    onChangeHandler(newValue)
  }

  return (
    <Autocomplete
      {...restProps}
      multiple={props?.multiple}
      limitTags={props?.multiple ? 1 : 1}
      value={value}
      options={filteredUserIds}
      getOptionLabel={userId => {
        const userDetails = userList?.find(eachUser => eachUser?._id === userId)
        
return userDetails?.accountType
          ? `${userDetails?.firstName} ${userDetails?.lastName} / ${USER_ROLE?.[userDetails?.accountType]?.display}`
          : ''
      }}
      renderInput={params => (
        <FormControl fullWidth>
          <TextField
            {...params}
            name="selectUser"
            type="search"
            inputProps={{
              ...params.inputProps,
              autoComplete: 'one-time-code',
            }}
            autoComplete="one-time-code"
            error={Boolean(errors?.[name])}
            label={label}
            sx={{
              // Fix the height of the autocomplete input
              '& .MuiInputBase-root': {
                minHeight: '55px',
                maxHeight: '55px',
                overflow: 'auto',
                alignItems: 'center',
              },

              // Limit chip size and truncate text
              '& .MuiChip-root': {
                maxWidth: '100px',
                overflow: 'auto',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                fontSize: '12px',
                height: 24,
              },

              // Limit number of visible chips
              '& .MuiAutocomplete-tag': {
                margin: '2px 4px 2px 0',
              },

              // Prevent layout breaking
              '& .MuiAutocomplete-inputRoot': {
                paddingTop: '4px !important',
                paddingBottom: '4px !important',
              },
            }}
          />
        </FormControl>
      )}
      renderOption={(props, userId, { selected }) => {
        const userDetails = userList?.find(eachUser => eachUser?._id === userId)

        return (
          <li {...props} key={userDetails?._id}>
            {restProps?.multiple && (
              <Checkbox
                icon={<CheckBoxOutlineBlankIcon fontSize='small' />}
                checkedIcon={<CheckBoxIcon fontSize='small' />}
                style={{ marginRight: 8 }}
                checked={selected}
              />
            )}
            {userDetails?.accountType
              ? `${userDetails?.firstName} ${userDetails?.lastName} / ${USER_ROLE?.[userDetails?.accountType]?.display}`
              : ''}
          </li>
        )
      }}
      PaperComponent={paperProps => {
        const { children, ...restPaperProps } = paperProps

        return (
          <Paper {...restPaperProps}>
            {restProps?.multiple && (
              <>
                <Box
                  onMouseDown={e => e.preventDefault()} // prevent blur
                  pl={6}
                  py={2}
                >
                  <FormControlLabel
                    onClick={e => {
                      e.preventDefault()
                      handleSelectAllToggle()
                    }}
                    label='Select all'
                    control={
                      <Checkbox
                        id='select-all-checkbox'
                        checked={selectAll}
                        indeterminate={
                          value?.length > 0 &&
                          value.length < filteredUserIds.length
                        }
                      />
                    }
                  />
                </Box>
                <Divider />
              </>
            )}
            {children}
          </Paper>
        )
      }}
      onChange={(_, selectedUser) => {
        onChangeHandler(selectedUser)
      }}
    />
  )
}

export default AutocompleteUser
