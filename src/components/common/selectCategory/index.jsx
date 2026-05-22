import {
  Autocomplete,
  Box,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Paper,
  TextField
} from '@mui/material'
import { useEffect } from 'react'
import { Controller } from 'react-hook-form'
import useSelectCategory from './useSelectCategory'
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank'
import CheckBoxIcon from '@mui/icons-material/CheckBox'
import { CATEGORY_TYPE } from 'src/components/categoryManager/list/Constants'
import { isNonEmptyArray } from 'src/utils'

const SelectCategory = props => {
  const {
    control,
    errors,
    onSubmit = () => { },
    handleSubmit = () => { }, // TODO handleSumbit is may not in use so we can check and remove this later on.
    reset = () => { },
    categoryFieldConfig = {},
    setSelectedCategories,
    setCategoryObject = () => { },
    hideStoryCategories = [],
    gridStyle = {
      l1: {},
      l2: {},
      l3: {},
      l4: {}
    },
    watch = () => { },
    ...restProps
  } = props

  const {
    categories,
    setCategories,

    categoryL1,
    categoryL2,
    categoryL3,
    categoryL4,

    setCategoryL2,
    setCategoryL3,
    setCategoryL4,

    handleToggleSelectAll,

    selectAllCategories,
    setSelectAllCategories,

    commonEntitiesTranslation
  } = useSelectCategory(props)

  useEffect(() => {
    if (setSelectedCategories) {
      setSelectedCategories(categories)
    }
  }, [categories])

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={5}>
        {/* L1 */}
        {(categoryFieldConfig?.categoryL1?.visibility === true ||
          categoryFieldConfig?.categoryL1?.visibility === undefined) && (
            <Grid item xs={6} {...gridStyle.l1}>
              <FormControl fullWidth>
                <Controller
                  name='categoryL1'
                  control={control}
                  rules={{ required: categoryFieldConfig?.categoryL1?.required }}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      {...restProps}
                      multiple={restProps?.multiple}
                      limitTags={restProps?.multiple ? 1 : 1}
                      disabled={categoryFieldConfig?.categoryL1?.disabled}
                      value={
                        restProps?.multiple
                          ? Array.isArray(value) ? value : []
                          : value ?? null
                      }
                      options={
                        categoryL1
                          ?.filter(category => !hideStoryCategories?.includes(category?.type))
                          ?.map(eachItem => eachItem?._id) ?? []
                      }
                      renderOption={(props, categoryId, { selected }) => (
                        <li {...props} key={categoryId}>
                          {restProps?.multiple && (
                            <Checkbox
                              icon={<CheckBoxOutlineBlankIcon fontSize='small' />}
                              checkedIcon={<CheckBoxIcon fontSize='small' />}
                              style={{ marginRight: 8 }}
                              checked={selected || selectAllCategories.l1}
                            />
                          )}
                          {categoryL1?.find(eachItem => eachItem?._id === categoryId)?.name ?? ''}
                        </li>
                      )}
                      getOptionLabel={id => categoryL1?.find(category => category._id === id)?.name ?? ''}
                      renderInput={params => (
                        <TextField
                          {...params}
                          error={Boolean(errors?.categoryL1)}
                          label={`${commonEntitiesTranslation?.category?.l1} ${!categoryFieldConfig?.categoryL1?.required ? '(optional)' : ''}`}
                        />
                      )}
                      onChange={(_, selectedId, reason) => {
                        onChange(selectedId)
                        setCategoryL2()
                        setCategoryL3()
                        setCategoryL4()

                        setCategories({
                          l1: selectedId ?? null,
                          l2: null,
                          l3: null,
                          l4: null
                        })

                        if (restProps?.multiple) {
                          if (reason === 'clear' || reason === 'removeOption') {
                            setSelectAllCategories(prev => ({ ...prev, l1: false }))
                          }
                          if (reason === 'selectOption' && selectedId?.length === categoryL1?.length) {
                            setSelectAllCategories(prev => ({ ...prev, l1: true }))
                          }
                        }

                        if (setCategoryObject) {
                          setCategoryObject({
                            l1: restProps?.multiple
                              ? selectedId?.map(id => categoryL1?.find(c => c._id === id)) ?? []
                              : categoryL1?.find(c => c._id === selectedId) ?? {},
                            l2: {},
                            l3: {},
                            l4: {}
                          })
                        }

                        reset(formValues => ({
                          ...formValues,
                          categoryL2: null,
                          categoryL3: null,
                          categoryL4: null
                        }))
                      }}
                      PaperComponent={paperProps => {
                        const { children, ...restPaperProps } = paperProps

                        return (
                          <Paper {...restPaperProps}>
                            {isNonEmptyArray(categoryL1) && restProps?.multiple && (
                              <>
                                <Box
                                  onMouseDown={e => e.preventDefault()} // prevent blur
                                  pl={6}
                                  py={2}
                                >
                                  <FormControlLabel
                                    onClick={e => {
                                      e.preventDefault()
                                      handleToggleSelectAll(
                                        CATEGORY_TYPE.l1.level,
                                        'categoryL1',
                                        categoryL1
                                          ?.filter(category => !hideStoryCategories?.includes(category?.type))
                                          ?.map(eachItem => eachItem?._id),
                                        onChange
                                      )
                                    }}
                                    label='Select all'
                                    control={<Checkbox id='select-all-checkbox' checked={selectAllCategories?.l1} />}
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
                  )}
                />
                {errors?.categoryL1 && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}

        {/* L2 */}
        {(categoryFieldConfig?.categoryL2?.visibility === true ||
          categoryFieldConfig?.categoryL2?.visibility === undefined) && (
            <Grid item xs={6} {...gridStyle.l2}>
              <FormControl fullWidth disabled={!categories.l1}>
                <Controller
                  name='categoryL2'
                  control={control}
                  rules={{ required: categoryFieldConfig?.categoryL2?.required }}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      {...restProps}
                      disabled={categoryFieldConfig?.categoryL2?.disabled || !watch('categoryL1')}
                      value={value}
                      options={
                        categoryL2
                          ?.filter(category => !hideStoryCategories?.includes(category?.type))
                          ?.map(eachItem => eachItem?._id) ?? []
                      }
                      getOptionLabel={id => categoryL2?.find(category => category._id === id)?.name ?? ''}
                      renderInput={params => (
                        <TextField
                          {...params}
                          error={Boolean(errors?.categoryL2)}
                          label={`${commonEntitiesTranslation?.category?.l2} ${!categoryFieldConfig?.categoryL2?.required ? '(optional)' : ''
                            }`}
                        />
                      )}
                      onChange={(_, selectedId) => {
                        onChange(selectedId)
                        setCategoryL3()
                        setCategoryL4()

                        setCategories(prevState => ({
                          ...prevState,
                          l2: selectedId,
                          l3: null,
                          l4: null
                        }))
                        if (setCategoryObject) {
                          setCategoryObject(prevState => ({
                            ...prevState,
                            l2: categoryL2.find(eachCategory => eachCategory._id === selectedId),
                            l3: {},
                            l4: {}
                          }))
                        }

                        reset(formValues => ({
                          ...formValues,
                          categoryL3: null,
                          categoryL4: null
                        }))
                      }}
                    />
                  )}
                />
                {errors?.categoryL2 && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}

        {/* L3 */}
        {/* Visible when l2 is selected */}
        {watch('categoryL2') &&
          (categoryFieldConfig?.categoryL3?.visibility === true ||
            categoryFieldConfig?.categoryL3?.visibility === undefined) && (
            <Grid item xs={6} {...gridStyle.l3}>
              <FormControl fullWidth disabled={!categories.l2}>
                <Controller
                  name='categoryL3'
                  control={control}
                  rules={{ required: categoryFieldConfig?.categoryL3?.required }}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      {...restProps}
                      disabled={categoryFieldConfig?.categoryL3?.disabled || !watch('categoryL2')}
                      value={value}
                      options={
                        categoryL3
                          ?.filter(category => !hideStoryCategories?.includes(category?.type))
                          ?.map(eachItem => eachItem?._id) ?? []
                      }
                      getOptionLabel={id => categoryL3?.find(category => category._id === id)?.name ?? ''}
                      renderInput={params => (
                        <TextField
                          {...params}
                          error={Boolean(errors?.categoryL3)}
                          label={`${commonEntitiesTranslation?.category?.l3} ${!categoryFieldConfig?.categoryL3?.required ? '(optional)' : ''
                            }`}
                        />
                      )}
                      onChange={(_, selectedId) => {
                        onChange(selectedId)
                        setCategoryL4()

                        setCategories(prevState => ({
                          ...prevState,
                          l3: selectedId,
                          l4: null
                        }))
                        if (setCategoryObject) {
                          setCategoryObject(prevState => ({
                            ...prevState,
                            l3: categoryL3.find(eachCategory => eachCategory._id === selectedId),
                            l4: {}
                          }))
                        }
                        reset(formValues => ({
                          ...formValues,
                          categoryL4: null
                        }))
                      }}
                    />
                  )}
                />
                {errors?.categoryL3 && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}

        {/* L4 */}
        {/* Visible when l2 is selected */}
        {watch('categoryL2') &&
          (categoryFieldConfig?.categoryL4?.visibility === true ||
            categoryFieldConfig?.categoryL4?.visibility === undefined) && (
            <Grid item xs={6} {...gridStyle.l4}>
              <FormControl fullWidth disabled={!categories.l3}>
                <Controller
                  name='categoryL4'
                  control={control}
                  rules={{ required: categoryFieldConfig?.categoryL4?.required }}
                  render={({ field: { value, onChange } }) => (
                    <Autocomplete
                      {...restProps}
                      disabled={categoryFieldConfig?.categoryL4?.disabled || !watch('categoryL3')}
                      value={value}
                      options={
                        categoryL4
                          ?.filter(category => !hideStoryCategories?.includes(category?.type))
                          ?.map(eachItem => eachItem?._id) ?? []
                      }
                      getOptionLabel={id => categoryL4?.find(category => category._id === id)?.name ?? ''}
                      renderOption={(props, option, { selected }) => (
                        <li {...props}>{categoryL4?.find(eachItem => eachItem?._id === option)?.name ?? ''}</li>
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          error={Boolean(errors?.categoryL4)}
                          label={`${commonEntitiesTranslation?.category?.l4} ${!categoryFieldConfig?.categoryL4?.required ? '(optional)' : ''
                            }`}
                        />
                      )}
                      onChange={(_, selectedId) => {
                        onChange(selectedId)

                        setCategories(prevState => ({
                          ...prevState,
                          l4: selectedId
                        }))

                        if (setCategoryObject) {
                          setCategoryObject(prevState => ({
                            ...prevState,
                            l4: categoryL4?.find(eachCategory => eachCategory._id === selectedId)
                          }))
                        }
                      }}
                    />
                  )}
                />
                {errors?.categoryL4 && (
                  <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                )}
              </FormControl>
            </Grid>
          )}
      </Grid>
    </form>
  )
}

export default SelectCategory
