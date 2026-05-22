import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  FormControl,
  Grid,
  InputLabel,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  Typography
} from '@mui/material'
import { BORDER_RADIUS, SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import LiveTVWidgetModal from '../modals/liveTvWidget'
import PollWidgetModal from '../modals/pollWidget'
import PinStoryWidgetModal from '../modals/pinStory'
import PinAnchorWidgetModal from '../modals/pinAnchor'
import useHomePageManager from './useHomePageManager'
import UpsertTrendingBar from 'src/components/trendingBarManager/upsert'
import PinPlaylistWidgetModal from '../modals/pinPlaylist'
import { pageManagerConfig, sizes } from '../Constants'
import QuoteWidgetModal from '../modals/quoteWidget'
import PinEmbedWidgetModal from '../modals/pinEmbed'
import { RepublicDialog } from 'src/components/common/republicDialog'
import lodash from 'lodash'
import Seo from '../modals/seo'
import UpsertNavigation from 'src/components/categoryManager/upsertCategory/layouts/navigation/upsertModal'
import { NAVIGATION_BAR_TYPE } from 'src/components/categoryManager/upsertCategory/layouts/navigation/upsertModal/constants'
import RepublicSpinner from 'src/components/common/spinner'
import SwitchesCustomized from 'src/components/common/switcher'
import PageManagerCreateModal from '../create'
import PinAdsWidgetModel from '../modals/pinAds'
import { Icon } from '@iconify/react'
import CopySection from 'src/components/templateCommon/copySection'
import OptionsMenu from 'src/@core/components/option-menu'
import PinBanner from 'src/components/templateCommon/pinBanner'
import { WidgetMultiSection } from 'src/components/templateCommon/widgetMultiSection'
import RollBackToHistort from 'src/components/rollback'
import RollBackToHistory from 'src/components/rollback'

const HomePageManager = props => {
  // ** Props
  // const { getPageDetails } = props

  const {
    role,

    loading,

    homePageSections,

    homepageWidgetListResponse,

    saveMode,

    handleWidgetModalClose,

    selectedDetails,

    handleTrendingBarClose,
    trendingBarSource,

    selectedWidgetForCreation,
    selectSectionHandler,

    createSectionHandler,
    performUpdateSection,

    performPublishPage,
    performResetPage,

    resetModalVisibility,
    setResetModalVisibility,

    pageManagerTranslation,
    categoryTranslation,

    addNavigation,

    mode,
    setMode,
    handleModalClose,

    shiftSection,

    getPageDetails,

    copySection,
    copySectionMode,
    setCopySectionMode
  } = useHomePageManager(props)

  const detailPageTranslation = pageManagerTranslation?.detailPage

  return (
    <>
      <Card>
        <CardHeader
          title={`${detailPageTranslation?.page?.title || ''} / ${lodash.startCase(homepageWidgetListResponse?.title) ?? ''
            }`}
          action={
            <Stack width={"650px"} direction={'row'} gap={3}>
              {pageManagerConfig(role)?.page.actions.add.section.allowed && (
                <>
                  <FormControl fullWidth>
                    <InputLabel>{detailPageTranslation?.fields?.sectionType}</InputLabel>
                    <Select
                      fullWidth
                      value={selectedWidgetForCreation?.type ?? ''}
                      label={detailPageTranslation?.fields?.sectionType}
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
                    style={{ width: '55%' }}
                    disabled={!selectedWidgetForCreation}
                    sx={{ whiteSpace: "nowrap" }}
                    variant='contained'
                    onClick={createSectionHandler}
                  >
                    {detailPageTranslation?.action?.addSection}
                  </Button>
                  <Button
                    style={{ width: '55%' }}
                    sx={{ whiteSpace: "nowrap" }}
                    variant='contained'
                    onClick={() => setMode(SAVE_MODE.UPDATE)}
                  >
                    Edit
                  </Button>

                  <Button style={{ width: '65%' }} variant='contained' onClick={() => {
                    setCopySectionMode(true)
                  }}>
                    Paste Section
                  </Button>
                </>
              )}

            </Stack>
          }
        />
        <CardContent>
          <Grid container>
            {homepageWidgetListResponse && homePageSections ? (
              homePageSections?.filter(eachSection => {
                const widgetType = eachSection?.sectionDetails?.groupPin?.length === 1 && eachSection?.sectionDetails?.groupPin[0]?.widgetType

                // return pageManagerConfig(role, widgetType)?.page.actions.allowVisibilityToggle

                return true

              })?.map((eachSection, index) => {
                const widgetType = eachSection?.sectionDetails?.groupPin?.length === 1 && eachSection?.sectionDetails?.groupPin[0]?.widgetType

                return (
                  <Grid key={index} item xs={eachSection?.gridSize?.xs || sizes[eachSection?.sectionDetails?.dGrid]}>
                    <Card style={eachSection?.style ?? {}}>
                      <CardHeader
                        title={
                          <Typography
                            color={eachSection?.style?.color}
                            fontSize={18}
                            display={'flex'}
                            alignItems={'center'}
                          >
                            <Typography color={eachSection?.style?.color} variant='h6' fontSize={20}>
                              {eachSection?.title}
                            </Typography>
                          </Typography>
                        }
                        action={
                          <Stack direction={'row'} gap={3}>
                            {typeof eachSection?.toggleStatus === 'function' && pageManagerConfig(role, widgetType)?.page.actions.allowVisibilityToggle && (
                              <SwitchesCustomized
                                checked={eachSection?.sectionDetails?.status}
                                handleOnChange={checked => {
                                  eachSection?.toggleStatus(checked, eachSection)
                                }}
                              />
                            )}
                            {pageManagerConfig(role, widgetType)?.page.actions.update.section.allowed &&
                              eachSection?.actionUpdate && (
                                <Button
                                  style={{ borderRadius: BORDER_RADIUS, color: eachSection?.style?.color }}
                                  variant='outlined'
                                  color='info'
                                  onClick={eachSection?.actionUpdate}
                                >
                                  {detailPageTranslation?.action?.update}
                                </Button>
                              )}

                          </Stack>
                        }
                      />

                      {(pageManagerConfig(role)?.page.actions.sectionMovability || pageManagerConfig(role)?.page.actions.add.section.subSection.allowed || pageManagerConfig(role)?.page.actions.delete.section.allowed) &&
                        <Stack direction={"row"} alignItems={"center"} gap={3} justifyContent={"end"} px={5}>
                          {typeof eachSection?.toggleStatus === 'function' && (
                            pageManagerConfig(role)?.page.actions.sectionMovability && (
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
                          {pageManagerConfig(role)?.page.actions.add.section.subSection.allowed &&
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
                                  {detailPageTranslation?.action?.add}
                                </Button>
                              </>
                            )}
                          {/* {pageManagerConfig(role)?.page.actions.delete.section.allowed &&
                            eachSection?.actionDelete && (
                              <Button
                                style={{ borderRadius: BORDER_RADIUS }}
                                variant='outlined'
                                color='error'
                                onClick={eachSection?.actionDelete}
                              >
                                {detailPageTranslation?.action?.delete}
                              </Button>
                            )} */}

                          {eachSection?.actionDelete && <OptionsMenu
                            options={[
                              {
                                text: (
                                  <Button
                                    style={{ borderRadius: BORDER_RADIUS }}
                                    variant='outlined'
                                    color='error'
                                    onClick={eachSection?.actionDelete}
                                  >
                                    Delete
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
                          />}
                        </Stack>
                      }
                      <CardContent>{eachSection?.content}</CardContent>
                      {eachSection?.isSEOExtratags &&
                        <Grid display={'flex'} justifyContent={'end'} marginBottom={5} marginRight={5}>
                          <Button onClick={() => {
                            performUpdateSection(eachSection?.sectionDetails)
                          }}
                            variant='contained'
                            color='success'
                          >
                            {detailPageTranslation?.action?.update} ({eachSection?.sectionDetails?.title})
                          </Button>
                        </Grid>
                      }
                    </Card>

                    {eachSection?.addOnSections &&
                      eachSection?.addOnSections.map((eachSectionInfo, index) => (
                        <Card key={index}>
                          <CardHeader
                            title={
                              <Typography variant='h6'>
                                {detailPageTranslation?.sectionTitle} &nbsp;
                                <Typography variant='caption' fontSize={20}>
                                  (ex: {eachSectionInfo?.title})
                                </Typography>
                              </Typography>
                            }
                            action={
                              eachSectionInfo?.actionUpdate && (
                                <Button
                                  style={{ borderRadius: BORDER_RADIUS }}
                                  variant='outlined'
                                  color='info'
                                  onClick={eachSectionInfo?.actionUpdate}
                                >
                                  {detailPageTranslation?.action?.update}
                                </Button>
                              )
                            }
                          />
                          <CardContent>{eachSectionInfo?.content}</CardContent>
                        </Card>
                      ))}
                  </Grid>
                )
              })
            ) : (
              <Box sx={{ width: '100%' }}>
                <LinearProgress />
              </Box>
            )}
          </Grid>
        </CardContent>
        <CardActions style={{ position: 'relative' }}>
          <Grid
            style={{ position: 'fixed', bottom: '30px', right: '37%' }}
            container
            spacing={5}
            display={'flex'}
            justifyContent={'flex-end'}
          >
            <Grid item xs={1.5}>
              <Button
                fullWidth
                variant='contained'
                color='error'
                onClick={() => {
                  setResetModalVisibility(true)
                }}
              >
                {detailPageTranslation?.action?.reset}
              </Button>
            </Grid>
            <Grid item xs={1.5}>
              <Button disabled={loading} fullWidth variant='contained' color='success' onClick={performPublishPage}>
                {detailPageTranslation?.action?.publish}
              </Button>
            </Grid>
          </Grid>
        </CardActions>
      </Card>

      <Seo
        open={selectedDetails?.widgetType === WIDGET_TYPE.SEO}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        seoDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <LiveTVWidgetModal
        open={
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV ||
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV_STREAM
        }
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        liveTvDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <QuoteWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_COMMENT}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        quoteDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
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
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <PinPlaylistWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_PLAYLIST}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinPlaylistDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <PinAnchorWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.ANCHOR}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinAnchorDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <PollWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.POLL}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pollDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />

      <UpsertTrendingBar
        mode={saveMode}
        sourcePage={trendingBarSource}
        trendingBarInfo={selectedDetails}
        handleClose={handleTrendingBarClose}
        getPageDetails={getPageDetails}
      />

      <PinEmbedWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_EMBED}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinEmbedDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />



      <PinAdsWidgetModel
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_ADS}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        adsDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
      />


      <PinBanner
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_BANNER}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
        type={"PAGE"}
      />

      <WidgetMultiSection
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_CONTENT ||
          selectedDetails?.widgetType === WIDGET_TYPE.PIN_SHORTCODE || selectedDetails?.widgetType === WIDGET_TYPE.SEO_FOOTER}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={homepageWidgetListResponse}
        getPageDetails={getPageDetails}
        type={"PAGE"}
      />

      <CopySection
        mode={copySectionMode}
        handleModalClose={() => {
          setCopySectionMode(false)
        }}
        pageDetails={homepageWidgetListResponse}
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

      <UpsertNavigation
        loading={loading}
        mode={saveMode}
        open={selectedDetails?.widgetType === WIDGET_TYPE.TOP_NAVIGATION}
        type={NAVIGATION_BAR_TYPE.TOP}
        handleClose={handleWidgetModalClose}
        addNavigation={addNavigation}
        categoryTranslation={categoryTranslation}
      />

      <RepublicSpinner open={loading} />

      <PageManagerCreateModal
        mode={mode}
        setMode={setMode}
        homepageWidgetListResponse={homepageWidgetListResponse}
        handleClose={handleModalClose}
        getPageList={getPageDetails}
      />


      <RollBackToHistory 
        id={homepageWidgetListResponse?._id}
        homepageWidgetListResponse={homepageWidgetListResponse}
        moduleName='pagemanager'
        loading={loading}  
        reloadModule={getPageDetails}
      />


    </>
  )
}

export default HomePageManager
