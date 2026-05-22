import React, { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { DOMAIN_STEP, domainFormField } from '../utils/Constants'
import RTextField from 'src/components/common/input/RTextField'
import { Controller, useForm } from 'react-hook-form'
import RColorPicker from 'src/components/common/input/RColorPicker'
import RSelectField from 'src/components/common/input/RSelectField'
import { getApiCall } from 'src/services/http/HttpClient'
import { TEMPLATE, VENDER_CATEGORY } from 'src/services/http/EndPoints'

const HEADING_STYLE = { color: 'red', fontWeight: 600 }

const CategoryUpsertModel = props => {
  const { open, handleClose, handleSavePage, initialData, isEditMode } = props

  const categoryTabConfig = domainFormField[DOMAIN_STEP.CATEGORY]

  const [templateList, setTemplateList] = useState([])
  const [vendorCategries, setVendorCategries] = useState([])

  // ** Variables
  const defaultValues = {
    name: initialData?.name || '',
    slug: initialData?.slug || '',
    frontend_name: initialData?.frontend_name || '',
    color_code: '#FFFFFF',
    font_color: '#000000',
    description: initialData?.description || '',
    template: initialData?.template || '',
    subCategory: [],
    type: initialData?.type || [],
    alternatCategoryName:   initialData?.alternatCategoryName || []
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
    getValues
  } = useForm({ defaultValues, mode: 'onChange' })

  // GET API CALL
  const getLemplateList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTemplateList(response?.data)
      }
    }
    getApiCall(TEMPLATE({}), responseHandler)
  }

  const getVendorCategories = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setVendorCategries(response?.data)
      }
    }
    getApiCall(VENDER_CATEGORY, responseHandler)
  }



  useEffect(() => {
    getLemplateList()
    getVendorCategories()
  }, [])

  const resetValues = () => {
    reset(defaultValues)
  }

  return (
    <>
      <Dialog
        fullWidth={true}
        open={open}
        maxWidth='md'
        onClose={() => {
          resetValues()
          handleClose()
        }}
      >
        <DialogTitle>
          {isEditMode ? 'Edit Category' : 'Add Category'}
          <IconButton
            size='small'
            onClick={() => {
              handleClose()
              resetValues()
            }}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent
          style={{
            paddingTop: 10
          }}
        >
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12}>
                <Card>
                  <CardHeader title={<Typography sx={HEADING_STYLE}>Categroy Info</Typography>} />
                  <CardContent>
                    <Grid container spacing={5}>
                      <Grid item xs={12} sm={6}>
                        <RTextField
                          name={categoryTabConfig.name.name}
                          label={categoryTabConfig.name.display}
                          control={control}
                          errors={errors}
                          rules={categoryTabConfig.name.rules}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RTextField
                          name={categoryTabConfig.slug.name}
                          label={categoryTabConfig.slug.display}
                          control={control}
                          errors={errors}
                          rules={categoryTabConfig.slug.rules}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RTextField
                          name={categoryTabConfig.frontend_name.name}
                          label={categoryTabConfig.frontend_name.display}
                          control={control}
                          errors={errors}
                          rules={categoryTabConfig.frontend_name.rules}
                        />
                      </Grid>
                      <Grid item xs={12} sm={12}>
                        <RTextField
                          name={categoryTabConfig.description.name}
                          label={categoryTabConfig.description.display}
                          control={control}
                          errors={errors}
                          rules={categoryTabConfig.description.rules}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        sds
                        <RSelectField
                          name={categoryTabConfig.template.name}
                          label={categoryTabConfig.template.display}
                          control={control}
                          rules={categoryTabConfig.template.rules}
                          error={!!errors.template}
                          errorMessage={errors.template?.message}
                          options={templateList.map(item => ({ value: item._id, label: item.name }))}
                        />
                      </Grid>

                      <Grid item xs={12} sm={6}>
                        <RSelectField
                          name={categoryTabConfig.type.name}
                          label={categoryTabConfig.type.display}
                          control={control}
                          rules={categoryTabConfig.type.rules}
                          error={!!errors.template}
                          errorMessage={errors.template?.message}
                          isMulti={true}
                          options={Object.values(categoryTabConfig.type.value).map(item => ({
                            value: item.value,
                            label: item.display
                          }))}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <RSelectField
                          name={categoryTabConfig.alternatCategoryName.name}
                          label={categoryTabConfig.alternatCategoryName.display}
                          control={control}
                          rules={categoryTabConfig.alternatCategoryName.rules}
                          error={!!errors.alternatCategoryName}
                          errorMessage={errors.alternatCategoryName?.message}
                          isMulti={true}
                          options={vendorCategries?.map(item => ({
                            value: item,
                            label: item
                          }))}
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions>
          <Grid
            container
            style={{
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'end',
              paddingTop: 10,
              gap: 20
            }}
          >
            <Grid item xs={2}>
              <Button
                fullWidth
                variant={'contained'}
                color={'primary'}
                onClick={() => {
                  handleSubmit(handleSavePage)()
                }}
              >
                {isEditMode ? 'Save' : 'Add'}
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default CategoryUpsertModel
