import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  Stack,
  Typography,
  Chip,
  Box,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CardActions
} from '@mui/material'
import { blurryEffect, dummyCategories } from './Constants'
import useCategoryManagerPage from './useCategoryManagerPage'
import PollWidgetModal from 'src/components/pageManager/modals/pollWidget'
import { BORDER_RADIUS, SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import PinStoryWidgetModal from 'src/components/pageManager/modals/pinStory'
import UpsertTrendingBar from 'src/components/trendingBarManager/upsert'
import LiveTVWidgetModal from '../modals/liveTvWidget'
import PinAnchorWidgetModal from '../modals/pinAnchor'
import PinPlaylistWidgetModal from '../modals/pinPlaylist'
import { pageManagerConfig, sizes } from '../Constants'
import QuoteWidgetModal from '../modals/quoteWidget'
import PinEmbedWidgetModal from '../modals/pinEmbed'
import { RepublicDialog } from 'src/components/common/republicDialog'
import lodash from 'lodash'
import SwitchesCustomized from 'src/components/common/switcher'
import RepublicSpinner from 'src/components/common/spinner'
import PageManagerCreateModal from '../create'
import PinAdsWidgetModel from '../modals/pinAds'
import { Icon } from '@iconify/react'
import CopySection from 'src/components/templateCommon/copySection'
import OptionsMenu from 'src/@core/components/option-menu'
import PinBanner from 'src/components/templateCommon/pinBanner'
import { WidgetMultiSection } from 'src/components/templateCommon/widgetMultiSection'
import RollBackToHistory from 'src/components/rollback'

const CategoryPageManager = props => {
  // ** Props
  const { getPageDetails } = props

  // ** Custom hook
  const {
    role,

    loading,

    pageSectionListResponse,
    setPageSectionListResponse,

    categoryPageSections,

    saveMode,
    selectedDetails,

    handleWidgetModalClose,

    trendingBarSource,
    handleTrendingBarModalClose,

    selectedWidgetForCreation,
    selectSectionHandler,

    createSectionHandler,

    performPublishPage,
    performResetPage,

    resetModalVisibility,
    setResetModalVisibility,

    categoryPageManagerTranslation,

    mode,
    setMode,
    handleModalClose,

    shiftSection,

    copySection,
    copySectionMode,
    setCopySectionMode,

    performUpdateSection
  } = useCategoryManagerPage(props)

  const detailCategoryPageTranslation = categoryPageManagerTranslation?.detailPage

  return (
    <>
      <Card>
        <CardHeader
          title={`${detailCategoryPageTranslation?.category?.title} / ${lodash?.startCase(pageSectionListResponse?.title) ?? ''
            }`}
          action={
            <Stack width={"650px"} direction={'row'} gap={5}>
              {pageManagerConfig(role)?.category.actions.add.section.allowed && (
                <>
                  <FormControl fullWidth>
                    <InputLabel>{detailCategoryPageTranslation?.fields?.sectionType}</InputLabel>
                    <Select
                      value={selectedWidgetForCreation?.type ?? ''}
                      label={detailCategoryPageTranslation?.fields?.sectionType}
                      onChange={selectSectionHandler}
                    >
                      {/* Section === Widget, Don't get confused */}
                      {Object.values(WIDGET_TYPE)
                        ?.filter(widget => widget.allowCreation)
                        .map(widget => (
                          <MenuItem key={widget.type} value={widget.type}>
                            {widget.display}
                          </MenuItem>
                        ))}
                    </Select>
                  </FormControl>
                  <Button
                    disabled={!selectedWidgetForCreation}
                    sx={{ width: '50%' }}
                    variant='contained'
                    onClick={createSectionHandler}
                  >
                    {detailCategoryPageTranslation?.action?.addSection}
                  </Button>

                  <Button sx={{ width: '80%' }} variant='contained' onClick={() => setMode(SAVE_MODE.UPDATE)}>
                    Edit
                  </Button>

                  <Button fullWidth variant='contained' onClick={() => {
                    setCopySectionMode(true)
                  }}>
                    Paste Section
                  </Button>
                </>
              )}
            </Stack>
          }
        />
        {pageSectionListResponse ? (
          <>
            <Stack direction={'column'}>
              {/*CardHeader is kept here to maintain gap */}
              <CardHeader title={''} />
              <Stack
                direction={'row'}
                overflow={'auto'}
                gap={5}
                alignItems={'center'}
                width={'100%'}
                marginLeft={5}
                paddingBottom={5}
              >
                {dummyCategories.map(item => {
                  return <Chip key={item._id} label={item?.title} sx={{ ...blurryEffect, fontSize: 18, p: 5 }} />
                })}
              </Stack>
            </Stack>
            <CardContent>
              <Grid container spacing={5}>
                {categoryPageSections?.filter((eachSection) => {
                  const widgetType = eachSection?.sectionDetails?.groupPin?.length === 1 && eachSection?.sectionDetails?.groupPin[0]?.widgetType

                  return (pageManagerConfig(role, widgetType)?.category.actions.allowVisibilityToggle)
                })?.map((eachSection, index) => {
                  if (eachSection?.visibiltiy) {
                    const widgetType = eachSection?.sectionDetails?.groupPin?.length === 1 && eachSection?.sectionDetails?.groupPin[0]?.widgetType

                    return (
                      <Grid key={index} item xs={eachSection?.gridSize?.xs || sizes[eachSection?.sectionDetails?.dGrid]}>
                        <Card>
                          <CardHeader
                            title={
                              <Typography fontSize={18} display={'flex'} alignItems={'center'}>
                                <Typography variant='h6' fontSize={20}>
                                  {eachSection?.title}
                                </Typography>
                              </Typography>
                            }
                            action={
                              <Stack direction={'row'} gap={3}>
                                {(typeof eachSection?.toggleStatus === 'function' && pageManagerConfig(role, widgetType)?.category.actions.allowVisibilityToggle) && (
                                  <SwitchesCustomized
                                    checked={eachSection?.sectionDetails?.status}
                                    handleOnChange={checked => {
                                      eachSection?.toggleStatus(checked, eachSection)
                                    }}
                                  />
                                )}


                                {pageManagerConfig(role)?.category.actions.update.section.allowed &&
                                  eachSection?.actionUpdate && (
                                    <Button
                                      style={{ borderRadius: BORDER_RADIUS }}
                                      variant='outlined'
                                      color='info'
                                      onClick={eachSection?.actionUpdate}
                                    >
                                      {detailCategoryPageTranslation?.action?.update}
                                    </Button>
                                  )}
                              </Stack>
                            }
                          />

                          {(pageManagerConfig(role)?.category.actions.sectionMovability || pageManagerConfig(role)?.category.actions.add.section.subSection.allowed || pageManagerConfig(role)?.category.actions.delete.section.allowed) &&

                            <Stack direction={"row"} alignItems={"center"} gap={3} justifyContent={"end"} px={5}>

                              {typeof eachSection?.toggleStatus === 'function' && (
                                pageManagerConfig(role)?.category.actions.sectionMovability && (
                                  <div>
                                    <Icon width={30} cursor={'pointer'} fontSize={40} icon={'mdi:arrow-up-bold'} onClick={() => {
                                      shiftSection(index, index - 1)
                                    }} />
                                    <Icon width={30} cursor={'pointer'} fontSize={40} icon={'mdi:arrow-down-bold'} onClick={() => {
                                      shiftSection(index, index + 1)
                                    }} />
                                  </div>
                                )
                              )}

                              {/* Checking for sub section coz the add seciton functionality is at the top  */}
                              {pageManagerConfig(role)?.category.actions.add.section.subSection.allowed &&
                                (eachSection?.sectionDetails?.widgetType === WIDGET_TYPE.PIN_GROUP ||
                                  eachSection?.sectionDetails?.widgetType === WIDGET_TYPE.PIN_WIDGET) &&
                                eachSection?.actionAdd && (
                                  <>
                                    <FormControl style={{ width: "200px" }}>
                                      <InputLabel>Select Section Type</InputLabel>
                                      <Select
                                        value={eachSection?.selectedWidgetType}
                                        label='Select Section Type'
                                        onChange={event => {
                                          eachSection.onChangeSelectedWidgetType(event?.target?.value)
                                        }}
                                      >
                                        {/* Section === Widget, Don't get confused */}
                                        {Object.values(WIDGET_TYPE)
                                          ?.filter(widget => widget.allowCreation)
                                          .map(widget => (
                                            <MenuItem key={widget.type} value={widget.type}>
                                              {widget.display}
                                            </MenuItem>
                                          ))}
                                      </Select>
                                    </FormControl>
                                    <Button
                                      style={{ borderRadius: BORDER_RADIUS }}
                                      variant='outlined'
                                      color='success'
                                      onClick={() => {
                                        eachSection?.actionAdd(eachSection)
                                      }}
                                    >
                                      {detailCategoryPageTranslation?.action?.add}
                                    </Button>
                                  </>
                                )}
                              {/* 
                              {pageManagerConfig(role, widgetType)?.category.actions.delete.section.allowed &&
                                eachSection?.actionDelete && (
                                  <Button
                                    style={{ borderRadius: BORDER_RADIUS }}
                                    variant='outlined'
                                    color='error'
                                    onClick={eachSection?.actionDelete}
                                  >
                                    {detailCategoryPageTranslation?.action?.delete}
                                  </Button>
                                )} */}
                              {pageManagerConfig(role, widgetType)?.category.actions.delete.section.allowed && eachSection?.actionDelete && (
                                <OptionsMenu
                                  options={[
                                    {
                                      text: (
                                        <Button
                                          style={{ borderRadius: BORDER_RADIUS }}
                                          variant='outlined'
                                          color='error'
                                          onClick={eachSection?.actionDelete}
                                        >
                                          {detailCategoryPageTranslation?.action?.delete}

                                        </Button>
                                      ),
                                      menuItemProps: {
                                        onClick: () => {
                                          eachSection?.actionDelete();
                                        },
                                      },
                                    },
                                    {
                                      text: "Copy",
                                      menuItemProps: {
                                        onClick: () => {
                                          copySection(eachSection?.sectionDetails)
                                        }
                                      }
                                    }]}
                                  iconButtonProps={{ size: 'small', className: 'card-more-options' }}
                                />)}
                            </Stack>
                          }
                          <CardContent>{eachSection?.content}</CardContent>
                          {eachSection?.isSEOExtratags &&
                            <>
                              <Grid display={'flex'} justifyContent={'end'} marginBottom={5} marginRight={5}>
                                <Button onClick={() => {
                                  performUpdateSection(eachSection?.sectionDetails)
                                }}
                                  variant='contained'
                                  color='success'
                                >
                                  {detailCategoryPageTranslation?.action?.publish} Tags ({eachSection?.sectionDetails?.title})
                                </Button>
                              </Grid>
                            </>
                          }
                        </Card>
                      </Grid>
                    )
                  }
                })}
              </Grid>
            </CardContent>
            <CardActions style={{ position: 'relative' }}>
              <Grid
                style={{ position: 'fixed', bottom: '30px', right: '40%' }}
                container
                spacing={5}
                display={'flex'}
                justifyContent={'flex-end'}
              >
                <Grid item xs={1}>
                  <Button
                    fullWidth
                    variant='contained'
                    color='error'
                    onClick={() => {
                      setResetModalVisibility(true)
                    }}
                  >
                    {detailCategoryPageTranslation?.action?.reset}
                  </Button>
                </Grid>
                <Grid item xs={1}>
                  <Button disabled={loading} fullWidth variant='contained' color='success' onClick={performPublishPage}>
                    {loading
                      ? detailCategoryPageTranslation?.action?.publishing
                      : detailCategoryPageTranslation?.action?.publish}
                  </Button>
                </Grid>
              </Grid>
            </CardActions>
          </>
        ) : (
          <Box sx={{ width: '100%' }}>
            <LinearProgress />
          </Box>
        )}
      </Card>

      <LiveTVWidgetModal
        open={
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV ||
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV_STREAM
        }
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        liveTvDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        setPageDetails={setPageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <QuoteWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_COMMENT}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        quoteDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        setPageDetails={setPageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PinStoryWidgetModal
        open={
          selectedDetails?.widgetType === WIDGET_TYPE.PIN_STORIES ||
          selectedDetails?.widgetType === WIDGET_TYPE.PIN_GROUP ||
          selectedDetails?.widgetType === WIDGET_TYPE.PIN_WIDGET
        }
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinStoryDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PinAnchorWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.ANCHOR}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinAnchorDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PinPlaylistWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_PLAYLIST}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinPlaylistDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PollWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.POLL}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pollDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <UpsertTrendingBar
        mode={saveMode}
        sourcePage={trendingBarSource}
        trendingBarInfo={selectedDetails}
        handleClose={handleTrendingBarModalClose}
        getPageDetails={getPageDetails}
        pageDetails={pageSectionListResponse}
      />

      <PinEmbedWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_EMBED}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinEmbedDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PinAdsWidgetModel
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_ADS}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        adsDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
      />

      <PinBanner
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_BANNER}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
        type={"PAGE"}
      />


      <WidgetMultiSection
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_CONTENT || selectedDetails?.widgetType === WIDGET_TYPE.PIN_SHORTCODE
          || selectedDetails?.widgetType === WIDGET_TYPE.SEO_FOOTER}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
        type={"PAGE"}
      />


      <CopySection
        mode={copySectionMode}
        handleModalClose={() => {
          setCopySectionMode(false)
        }}
        pageDetails={pageSectionListResponse}
        getPageDetails={getPageDetails}
        type={"PAGE"}
      />



      <RepublicDialog
        title={'Are you sure?'}
        description={'This action will reset all the changes you have made to the page.'}
        open={resetModalVisibility}
        positiveLabel={loading ? 'Reseting...' : 'Ok'}
        positiveProperties={{ disabled: loading }}
        handlePositive={performResetPage}
        handleNegative={() => {
          setResetModalVisibility(false)
        }}
        handleClose={() => {
          setResetModalVisibility(false)
        }}
      />

      <PageManagerCreateModal
        mode={mode}
        setMode={setMode}
        homepageWidgetListResponse={pageSectionListResponse}
        handleClose={handleModalClose}
        getPageList={getPageDetails}
      />

      <RollBackToHistory
        id={pageSectionListResponse?._id}
        moduleName='pagemanager'
        loading={loading}
        reloadModule={getPageDetails}
      />

      <RepublicSpinner open={loading} />
    </>
  )
}

export default CategoryPageManager
