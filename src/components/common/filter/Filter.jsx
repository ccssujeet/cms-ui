import { Autocomplete, FormControl, Grid, IconButton, InputLabel, MenuItem, Select, TextField } from '@mui/material'
import DatePickerWrapper from 'src/@core/styles/libs/react-datepicker'
import SearchTextField from 'src/components/common/SearchTextField'
import { CustomInput, isNonEmptyObject } from 'src/utils'
import DatePicker from 'react-datepicker'
import { HTTP_STATUS_CODE, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import { CURRENT_DATETIME, DATE_FORMAT } from 'src/utils/Date'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import SelectCategory from 'src/components/common/selectCategory'
import SelectUser from 'src/components/common/selecteUser'
import useUserList from 'src/hooks/users/useUserList'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { formField } from './constants'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import DateTimeRangePicker from '../DateTimeRangePicker'

const Filter = props => {
  const {
    filter,
    properties,
    details,

    searchValue,
    setSearchValue,

    handleSearch,

    storyTypeList,
    setSelectedStoryType,

    startDateRange,
    endDateRange,
    handleOnChangeRange,
    searchDateFilterHandler,

    setSelectedUserId,
    setSelectedCreatedBy,
    setSelectedCategoryId,

    customFormField,

    setSelectedHttpStatusCode,
    setSelectedDeviceType
  } = props

  // ** States
  const { userListResponse } = useUserList()
  const [userId, setUserId] = useState()
  const [createdById, setCreatedById] = useState()
  const [storyType, setStoryType] = useState(details?.storyType?.default)
  const [selectedStatus, setSelectedStatus] = useState(details?.httpStatusCode?.default || null);
  const [selectedDevice, setSelectedDevice] = useState(details?.deviceType?.default || null)

  // ** Custom hooks
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Variables
  const statusOptions = Object.keys(HTTP_STATUS_CODE).map((key) => ({
    label: `${HTTP_STATUS_CODE[key].value} - ${HTTP_STATUS_CODE[key].display}`,
    value: HTTP_STATUS_CODE[key].value,
  }));

  // Hooks
  const {
    control,
    formState: { errors },
    handleSubmit,
    reset,
    watch
  } = useForm()

  const isRangeSelection = properties?.dateRange?.selectsRange
  const selectCategoryFormConfig = isNonEmptyObject(customFormField) ? customFormField : formField

  return (
    <Grid container spacing={5}>
      {filter?.dateTimeRange?.visibility !== false && (
        <Grid item xs={12} md={12}>
          <DateTimeRangePicker
            startDate={startDateRange}
            endDate={endDateRange}
            onChange={handleOnChangeRange}
            onSearch={searchDateFilterHandler}
          />
        </Grid>
      )}

      {filter?.searchInput?.visibility !== false &&
        <Grid item xs={12} md={3}>
          <SearchTextField
            value={searchValue}
            onChange={event => {
              if (handleSearch) {
                handleSearch(event.target.value)
              } else if (setSearchValue) {
                setSearchValue(event.target.value)
              }
            }}
            clearSearch={() => {
              if (setSearchValue) {
                setSearchValue('')
              }
            }}
          />
        </Grid>
      }

      {filter?.deviceType?.visibility !== false &&
        <Grid item xs={3}>
          <FormControl fullWidth>
            <InputLabel>Select Device</InputLabel>
            <Select
              fullWidth
              label='Select Device'
              value={selectedDevice}
              onChange={(e) => {
                const device = e.target.value
                setSelectedDevice(device)

                if (setSelectedDeviceType) {
                  setSelectedDeviceType(device)
                }
              }}
            >
              <MenuItem value=''>All</MenuItem>
              <MenuItem value='mobile'>Mobile</MenuItem>
              <MenuItem value='desktop'>Desktop</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      }

      {filter?.statusCode?.visibility !== false &&
        <Grid item xs={3}>
          <FormControl fullWidth>
            <Autocomplete
              value={selectedStatus}
              options={statusOptions}
              getOptionLabel={(option) => option.label}
              onChange={(_, newValue) => {
                setSelectedStatus(newValue);
                if (setSelectedHttpStatusCode) {
                  setSelectedHttpStatusCode(newValue);
                }
              }}
              renderInput={(params) => <TextField {...params} label="Select HTTP Status" variant="outlined" />}
            />
          </FormControl>
        </Grid>
      }

      {filter?.storyType?.visibility !== false && (
        <Grid item xs={12} md={3}>
          <FormControl fullWidth>
            <Autocomplete
              {...(properties?.storyType ?? {})}
              value={storyType?.value}
              options={(storyTypeList ?? Object.values(STORY_TYPE))?.map(eachItem => eachItem?.value) ?? []}
              getOptionLabel={value =>
                (storyTypeList ?? Object.values(STORY_TYPE))?.find(eachStory => eachStory?.value === value)?.display ??
                ''
              }
              renderInput={params => (
                <TextField
                  {...params}
                  type='search'
                  inputProps={{
                    ...params.inputProps,
                    autoComplete: 'new-password'
                  }}
                  autoComplete='new-password'
                  label={commonEntitiesTranslation?.storyType}
                />
              )}
              onChange={(_, selectedStory) => {
                const selctedStoryType = (storyTypeList ?? Object.values(STORY_TYPE))?.find(
                  story => story?.value === selectedStory
                )

                setStoryType(selctedStoryType)
                if (setSelectedStoryType) {
                  setSelectedStoryType(selctedStoryType)
                }
              }}
            />
          </FormControl>
        </Grid>
      )}
      {filter?.category?.visibility !== false && (
        <Grid item xs={12} md={selectCategoryFormConfig?.category?.gridSize || 3}>
          <SelectCategory
            multiple={!!properties?.category?.multiple}
            disableCloseOnSelect={!!properties?.category?.disableCloseOnSelect}
            setSelectedCategories={setSelectedCategoryId}
            handleSubmit={handleSubmit}
            watch={watch}
            control={control}
            errors={errors}
            reset={reset}
            categoryFieldConfig={selectCategoryFormConfig?.category?.config}
            gridStyle={selectCategoryFormConfig?.category?.gridStyle || {
              l1: { xs: 12 }
            }}
          />
        </Grid>
      )}
      {filter?.user?.visibility !== false && (
        <Grid item xs={12} md={3}>
          <SelectUser
            control={control}
            multiple={!!properties?.user?.multiple}
            disableCloseOnSelect={!!properties?.user?.disableCloseOnSelect}
            userList={userListResponse}
            value={userId}
            errors={errors}
            label={commonEntitiesTranslation?.author}
            onChangeHandler={selectedUserId => {
              setSelectedUserId(selectedUserId)
              setUserId(selectedUserId)
            }}
            roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
          />
        </Grid>
      )}
      {filter?.createdBy?.visibility !== false && (
        <Grid item xs={12} md={3}>
          <SelectUser
            control={control}
            multiple={!!properties?.user?.multiple}
            disableCloseOnSelect={!!properties?.user?.disableCloseOnSelect}
            userList={userListResponse}
            value={createdById}
            errors={errors}
            label={commonEntitiesTranslation?.createdBy}
            onChangeHandler={selectedUserId => {
              if (setSelectedCreatedBy) {
                setSelectedCreatedBy(selectedUserId)
              }
              if (setCreatedById) {
                setCreatedById(selectedUserId)
              }
            }}
            roleFilter={[USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key]}
          />
        </Grid>
      )}
      {filter?.dateRange?.visibility !== false && (
        <>
          <Grid item xs={11} md={2.5}>
            <DatePickerWrapper>
              <DatePicker
                selectsRange={isRangeSelection ?? true}
                monthsShown={properties?.dateRange?.monthsShown ?? 2}
                endDate={isRangeSelection === false ? null : endDateRange}
                selected={startDateRange}
                startDate={startDateRange}
                shouldCloseOnSelect={isRangeSelection === false}
                dateFormat={DATE_FORMAT}
                maxDate={CURRENT_DATETIME}
                onChange={handleOnChangeRange}
                customInput={
                  isRangeSelection ?
                    <CustomInput label={commonEntitiesTranslation?.date} start={startDateRange} />
                    : <CustomInput label={commonEntitiesTranslation?.date} end={endDateRange} start={startDateRange} />
                }
              />
            </DatePickerWrapper>
          </Grid>
          <Grid item xs={1} md={0.5} sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton size='large' onClick={searchDateFilterHandler}>
              <Icon icon='gala:search' />
            </IconButton>
          </Grid>
        </>
      )}
    </Grid>
  )
}

export default Filter
