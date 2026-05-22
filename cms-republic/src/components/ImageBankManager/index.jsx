import { Box, Button, Card, CardContent, CardHeader, FormControl, Grid, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material'
import CardWithImage from 'src/components/cards/CardWithImage'
import ImageUploadModal from './ImageUploadModal'
import SearchTextField from 'src/components/common/SearchTextField'
import GIFUploadModal from './GIFUploadModal'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import useImageBank from './useImageBank'
import RepublicSpinner from '../common/spinner'
import { generateAspectRatioImageURL, isNonEmptyArray } from 'src/utils'
import { SAVE_MODE, UPLOAD_TYPE } from 'src/utils/Constants'
import { IMAGE_BANK_ACTIONS, IMAGE_BANK_MODE, IMAGE_TYPE_OPTIONS } from './constants'

const ImageBankManager = props => {
  const {
    mode,
    multiple,
    pickedImage,
    setPickedImage,
    pickedImages = [],
    setPickedImages,
    customFooter,
    imageTypeOptions = Object.values(IMAGE_TYPE_OPTIONS),
    allowedAction = Object.values(IMAGE_BANK_ACTIONS)
  } = props

  const {
    getImageBankList,
    imageBankListResponse,

    handleModalClose,
    handleLoadMore,
    handleModalConfirm,

    handleImageViewDetails,
    handleSearch,

    searchValue,
    setSearchValue,

    saveMode,
    setSaveMode,

    selectedImage,
    setImageUploadType,

    imageUploadType,

    files,
    setFiles,

    uploadImageType,
    setUploadImageType,

    loading,

    validateOnBulkUpload,
    setValidateOnBulkUpload,

    uploadImageDetailsLoader,
    imageBankTranslation,

    uploadRatio,
    setUploadRatio,

    imageType,
    setImageType,
    role,

    setPage
  } = useImageBank(props)

  const actionsTranslation = imageBankTranslation?.action

  const LoadingButton = props => {
    const { loading = false, onClick, visibility } = props

    if (visibility) {
      return (
        <Button
          variant='contained'
          onClick={onClick}
          endIcon={<Icon icon={loading ? 'eos-icons:three-dots-loading' : 'mdi:arrow-bottom'} />}
          sx={{ width: 'fit-content', alignSelf: 'center', borderRadius: 10 }}
        >
          {loading ? actionsTranslation?.loading : actionsTranslation?.loadMore}
        </Button>
      )
    }

    return <></>
  }

  return (
    <>
      <Card>
        <CardHeader title={imageBankTranslation?.listing?.title}
          action={
            <Grid container spacing={2}>
              {
                allowedAction?.includes(IMAGE_BANK_ACTIONS.ADD_MULTIPLE_IMAGES) &&
                <Grid item xs={allowedAction.length === 1 ? 12 : allowedAction.length === 2 ? 6 : 4} width={'200px'}>
                  <Button
                    fullWidth
                    size='medium'
                    variant='contained'
                    color='success'
                    onClick={() => {
                      setSaveMode(SAVE_MODE.CREATE)
                      setImageUploadType(UPLOAD_TYPE.IMAGES)
                    }}
                  >
                    {actionsTranslation?.addImage}
                  </Button>
                </Grid>
              }
              {
                allowedAction?.includes(IMAGE_BANK_ACTIONS.ADD_GIF) &&

                <Grid item xs={allowedAction.length === 1 ? 12 : allowedAction.length === 2 ? 6 : 4} width={'200px'}>
                  <Button
                    fullWidth
                    size='medium'
                    variant='contained'
                    color='info'
                    onClick={() => {
                      setUploadImageType('GIF')
                      setUploadRatio({
                        '16_9': null,
                        '1_1': null,
                        '4_3': null,
                        '3_4': null,
                        '9_16': null
                      })
                    }}
                  >
                    {actionsTranslation?.addGIF}
                  </Button>
                </Grid>
              }

              {
                allowedAction?.includes(IMAGE_BANK_ACTIONS.ADD_SINGLE_IMAGE) &&

                <Grid item xs={allowedAction.length === 1 ? 12 : allowedAction.length === 2 ? 6 : 4} width={'300px'}>
                  <Button
                    fullWidth
                    size='medium'
                    variant='contained'
                    color='info'
                    onClick={() => {
                      setUploadRatio({
                        'file': null,
                      })
                      setUploadImageType('SINGLE')
                    }}
                  >
                    {actionsTranslation?.addSingleImage}
                  </Button>
                </Grid>
              }
            </Grid>
          }
        />
        <CardContent>
          <Stack direction={'column'} spacing={5} justifyContent={'space-between'}>
            <Grid container spacing={2}>
              <Grid item xs={9}>
                <SearchTextField
                  size='small'
                  value={searchValue}
                  onChange={handleSearch}
                  clearSearch={() => {
                    setSearchValue('')
                  }}
                />
              </Grid>
              <Grid item xs={3}>
                <FormControl fullWidth>
                  <InputLabel id="image-type-label">Image Type</InputLabel>
                  <Select
                    size='small'
                    id="image-type-select"
                    value={imageType}
                    label="Image Type"
                    onChange={(e) => {
                      setPage(0)
                      setImageType(e.target.value)
                    }}
                  >
                    {imageTypeOptions?.map((eachItem) => (
                      <MenuItem key={eachItem.value} value={eachItem.value}>
                        {eachItem.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <Grid container spacing={2}>
              {isNonEmptyArray(imageBankListResponse?.data)
                ? imageBankListResponse?.data?.map((image, index) => {
                  return (
                    <Grid item key={index} xs={2}>
                      <CardWithImage
                        isSelective={mode === IMAGE_BANK_MODE.SELECTION}
                        image={generateAspectRatioImageURL(image)}
                        title={image?.title || image?.fileName}
                        handleClick={() => handleImageViewDetails(image)}
                        versionsAvailable={image?.versions && Object.keys(image?.versions)?.length - 1 || 1}
                        checked={
                          multiple
                            ? pickedImages?.findIndex(eachImage => eachImage._id === image._id) !== -1
                            : image?._id === pickedImage?._id
                        }
                        timestamp={image?.createdAt}
                        handleCheckboxOnChange={() => {
                          if (multiple) {
                            const currentIndex = pickedImages?.findIndex(eachImage => eachImage._id === image._id)

                            const newPicked = [...pickedImages]

                            if (currentIndex === -1) {
                              newPicked.push(image)
                            } else {
                              newPicked.splice(currentIndex, 1)
                            }
                            setPickedImages(newPicked)
                          } else {
                            setPickedImage(image)
                          }
                        }}
                      />
                    </Grid>
                  )
                })
                : !loading && (
                  <Box
                    width={'100%'}
                    height={'100%'}
                    display={'flex'}
                    alignItems={'center'}
                    justifyContent={'center'}
                  >
                    <Typography variant='h4'>Sorry, we couldn't find any results</Typography>
                  </Box>
                )}
            </Grid>

            {/* Load more button */}
            <LoadingButton
              loading={loading}
              onClick={handleLoadMore}
              visibility={
                (loading || isNonEmptyArray(imageBankListResponse?.data)) &&
                imageBankListResponse?.currentPage + 1 !== imageBankListResponse?.totalPages
              }
            />
            {customFooter}
          </Stack>
        </CardContent>
      </Card>

      <ImageUploadModal
        saveMode={saveMode}
        getImageBankList={getImageBankList}
        isSelective={mode === IMAGE_BANK_MODE.SELECTION}
        selectedImage={selectedImage}
        uploadType={imageUploadType}
        handleClose={handleModalClose}
        handleConfirm={handleModalConfirm}
        files={files}
        setFiles={setFiles}
        validateOnBulkUpload={validateOnBulkUpload}
        setValidateOnBulkUpload={setValidateOnBulkUpload}
        uploadImageDetailsLoader={uploadImageDetailsLoader}
      />

      <GIFUploadModal
        getImageBankList={getImageBankList}
        uploadImageType={uploadImageType}
        setUploadImageType={setUploadImageType}
        handleClose={handleModalClose}
        ratioState={uploadRatio}
      />
      <RepublicSpinner open={loading} />
    </>
  )
}

export default ImageBankManager
