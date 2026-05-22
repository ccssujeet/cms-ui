import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton } from '@mui/material'
import Icon from 'src/@core/components/icon'
import RepublicSpinner from 'src/components/common/spinner'
import { MediaModal } from 'src/components/writingStory/media/mediaModal'
import { SAVE_MODE } from 'src/utils/Constants'
import BannerInfo from './layouts/bannerInfo'
import CategoryInfo from './layouts/categoryInfo'
import MenuInfo from './layouts/menu'
import SubNavigation from './layouts/navigation/subNav'
import TopNavigation from './layouts/navigation/topNav'
import { NAVIGATION_BAR_TYPE } from './layouts/navigation/upsertModal/constants'
import Redirection from './layouts/redirection'
import SeoInfo from './layouts/seo'
import StoryInfo from './layouts/storyInfo'
import { VisibilityConfig } from './layouts/visibilityConfig'
import { useUpsertCategory } from './useUpsertCategory'

const UpsertCategoryManager = props => {
  const { mode, upsertCategoryType } = props

  const {
    loading,

    control,
    handleSubmit,
    errors,
    watch,
    getValues,
    reset,
    setValue,

    pickedMedia,
    setPickedMedia,
    mediaModalType,
    setMediaModalType,

    categoryModalCloseHandler,
    setCategories,

    handleMediaModalClose,
    handleMediaUpload,
    onSubmit,

    theme,
    color,
    setColor,
    fontColor,
    setFontColor,

    resetForm,

    role,

    categoryTranslation,

    dragAndDropHandler,
    selectedCategoryInfo,
    setSelectedCategoryInfo,
    templateList,
    vendorCategries,

    setLoading,

    setActiveImage,

    statusCodeList
  } = useUpsertCategory(props)

  const actionTranslation = categoryTranslation?.action
  const upsertCategoryTranslation = categoryTranslation?.upsert
  const sectionTranslation = upsertCategoryTranslation?.section
  const formFieldsTranslation = upsertCategoryTranslation?.formFields

  return (
    <Dialog open={mode !== undefined} maxWidth='lg' fullWidth>
      <DialogTitle>
        {upsertCategoryTranslation?.[mode?.key]?.title(upsertCategoryType?.level?.toUpperCase())}
        <IconButton
          size='small'
          onClick={categoryModalCloseHandler}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <form>
          {mode === SAVE_MODE.UPDATE && (
            <Grid item xs={12}>
              <TopNavigation
                setSelectedCategoryInfo={setSelectedCategoryInfo}
                dragAndDropHandler={dragAndDropHandler}
                categoryTranslation={categoryTranslation}
                list={selectedCategoryInfo?.[NAVIGATION_BAR_TYPE.TOP.key]}
              />
            </Grid>
          )}

          <Grid container spacing={5}>
            {mode === SAVE_MODE.UPDATE && (
              <Grid item xs={12}>
                <SubNavigation
                  setSelectedCategoryInfo={setSelectedCategoryInfo}
                  dragAndDropHandler={dragAndDropHandler}
                  categoryTranslation={categoryTranslation}
                  list={selectedCategoryInfo?.[NAVIGATION_BAR_TYPE.SUB.key]}
                />
              </Grid>
            )}

            <Grid item xs={12}>
              <CategoryInfo
                mode={mode}
                color={color}
                theme={theme}
                errors={errors}
                watch={watch}
                reset={reset}
                control={control}
                setColor={setColor}
                setValue={setValue}
                getValues={getValues}
                fontColor={fontColor}
                setLoading={setLoading}
                pickedMedia={pickedMedia}
                setFontColor={setFontColor}
                setCategories={setCategories}
                setMediaModalType={setMediaModalType}
                sectionTranslation={sectionTranslation}
                upsertCategoryType={upsertCategoryType}
                formFieldsTranslation={formFieldsTranslation}
              />
            </Grid>
            <Grid item xs={12}>
              <BannerInfo
                setActiveImage={setActiveImage}
                setMediaModalType={setMediaModalType}
                formFieldsTranslation={formFieldsTranslation}
                watch={watch}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
                setValue={setValue}
              />
            </Grid>
            <Grid item xs={12}>
              <SeoInfo
                formFieldsTranslation={formFieldsTranslation}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
                watch={watch}
              />
            </Grid>
            <Grid item xs={12}>
              <Redirection
                formFieldsTranslation={formFieldsTranslation}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
                statusCodeList={statusCodeList}
              />
            </Grid>
            <Grid item xs={12}>
              <StoryInfo
                mode={mode}
                role={role}
                formFieldsTranslation={formFieldsTranslation}
                templateList={templateList}
                vendorCategries={vendorCategries}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
              />
            </Grid>

            <Grid item xs={12}>
              <MenuInfo
                setValue={setValue}
                getValues={getValues}
                formFieldsTranslation={formFieldsTranslation}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
              />
            </Grid>
            <Grid item xs={12}>
              <VisibilityConfig
                formFieldsTranslation={formFieldsTranslation}
                sectionTranslation={sectionTranslation}
                control={control}
                errors={errors}
              />
            </Grid>
          </Grid>
        </form>
      </DialogContent>

      <DialogActions>
        <Grid container gap={5} justifyContent={'end'} sx={{ mt: 5 }}>
          <Grid item xs={2}>
            <Button fullWidth type='reset' variant='outlined' color='secondary' onClick={() => resetForm()}>
              {actionTranslation?.reset}
            </Button>
          </Grid>
          <Grid item xs={2}>
            <Button fullWidth onClick={handleSubmit(onSubmit)} variant='contained' color='secondary'>
              {actionTranslation?.[mode?.key]}
            </Button>
          </Grid>
        </Grid>
      </DialogActions>

      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleMediaUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />
      <RepublicSpinner open={loading} />
    </Dialog>
  )
}

export default UpsertCategoryManager
