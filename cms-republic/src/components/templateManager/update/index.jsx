import {
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography
} from '@mui/material'

import { BORDER_RADIUS, SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import PinStoryWidgetModal from '../modals/pinStory'
import { templateManagerConfig } from '../Constants'
import useTemplateUpdate from './useTemplateUpdate'
import PinAnchorWidgetModal from '../modals/pinAnchor'
import LiveTVWidgetModal from '../modals/liveTvWidget'
import PollWidgetModal from '../modals/pollWidget'
import PinPlaylistWidgetModal from '../modals/pinPlaylist'
import QuoteWidgetModal from '../modals/quoteWidget'
import PinEmbedWidgetModal from '../modals/pinEmbed'

import TemplateCreateModel from '../create'
import PinAdsWidgetModel from '../modals/pinAds'
import { sizes } from 'src/components/pageManager/Constants'
import { Icon } from '@iconify/react'
import RepublicSpinner from 'src/components/common/spinner'
import OptionsMenu from 'src/@core/components/option-menu'
import CopySection from '../../templateCommon/copySection'
import PinBanner from 'src/components/templateCommon/pinBanner'
import { WidgetMultiSection } from 'src/components/templateCommon/widgetMultiSection'

const UpdateTemplate = props => {
  const {
    role,
    saveMode,

    mode,
    setMode,

    templateDetails,
    setTemplateDetails,

    selectedDetails,
    templateSections,

    selectedWidgetForCreation,
    selectSectionHandler,
    createSectionHandler,
    handleWidgetModalClose,

    getTemplateDetails,
    handleModalClose,
    applyLatestTemplateAllPages,

    shiftSection,
    copySection,

    copySectionMode,
    setCopySectionMode,
    handleCopySectionModelClose,

    loading
  } = useTemplateUpdate(props)

  return (
    <>
      <Card>

        <CardHeader
          title={`Template Manager / ${templateDetails?.name}`}
          action={
            <Stack direction={'row'} gap={5} justifyContent='flex-end' width={"700px"}>
              <FormControl fullWidth>
                <InputLabel>Select Section Type </InputLabel>
                <Select
                  fullWidth
                  value={selectedWidgetForCreation?.type ?? ''}
                  label='Select Section Type'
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
                fullWidth
                disabled={!selectedWidgetForCreation}
                variant='contained'
                onClick={createSectionHandler}
              >
                Add Section
              </Button>
              <Button fullWidth variant='contained' onClick={() => setMode(SAVE_MODE.UPDATE)}>
                Edit
              </Button>
              <Button
                fullWidth
                color='success'
                variant='contained'
                onClick={() => applyLatestTemplateAllPages()}
              >
                Apply to all
              </Button>

              <Button fullWidth variant='contained' onClick={() => {
                setCopySectionMode(true)
              }}>
                Paste Section
              </Button>



            </Stack>
          }
        />
        <CardContent>
          <Grid container spacing={5}>
            {templateSections?.map((eachSection, index) => {
              if (eachSection?.visibiltiy) {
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
                          <>
                            <Stack direction={'row'} gap={5}>
                              {
                                templateManagerConfig(role)?.actions.sectionMovability && <>
                                  <Icon cursor={'pointer'} fontSize={40} icon={'mdi:arrow-up-bold'} onClick={() => {
                                    shiftSection(index, index - 1)
                                  }} />
                                  <Icon cursor={'pointer'} fontSize={40} icon={'mdi:arrow-down-bold'} onClick={() => {
                                    shiftSection(index, index + 1)
                                  }} />
                                </>
                              }
                              {/* Checking for sub section coz the add seciton functionality is at the top  */}
                              {templateManagerConfig(role)?.actions.add.section.subSection.allowed &&
                                (eachSection?.sectionDetails?.widgetType === WIDGET_TYPE.PIN_GROUP ||
                                  eachSection?.sectionDetails?.widgetType === WIDGET_TYPE.PIN_WIDGET) &&
                                eachSection?.actionAdd && (
                                  <>
                                    <FormControl fullWidth>
                                      <InputLabel>Select Section Type</InputLabel>
                                      <Select
                                        value={eachSection?.selectedWidgetType}
                                        label='Select Section Type'
                                        onChange={(event) => {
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
                                      Add
                                    </Button>
                                  </>

                                )}
                              {templateManagerConfig(role)?.actions.update.section.allowed &&
                                eachSection?.actionUpdate && (
                                  <Button
                                    style={{ borderRadius: BORDER_RADIUS }}
                                    variant='outlined'
                                    color='info'
                                    onClick={eachSection?.actionUpdate}
                                  >
                                    Update
                                  </Button>
                                )}
                              {/* {templateManagerConfig(role)?.actions.delete.section.allowed &&
                                eachSection?.actionDelete && (
                                  <Button
                                    style={{ borderRadius: BORDER_RADIUS }}
                                    variant='outlined'
                                    color='error'
                                    onClick={eachSection?.actionDelete}
                                  >
                                    Delete
                                  </Button>
                                )} */}

                              <OptionsMenu
                                options={[
                                  ...((templateManagerConfig(role)?.actions.delete.section.allowed &&
                                    eachSection?.actionDelete) ? [{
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
                                    }] : [{}]),
                                  {
                                    text: "Copy",
                                    menuItemProps: {
                                      onClick: () => {
                                        copySection(eachSection?.sectionDetails)
                                      }
                                    }
                                  }]}
                                iconButtonProps={{ size: 'small', className: 'card-more-options' }}
                              />
                            </Stack>

                          </>
                        }
                      />
                      <CardContent>
                        <Grid key={index} item xs={eachSection?.gridSize?.xs}>
                          <Card>
                            <CardContent>{eachSection?.content}</CardContent>
                          </Card>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                )
              }
            })}
          </Grid>
        </CardContent>
      </Card>

      <LiveTVWidgetModal
        open={
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV ||
          selectedDetails?.widgetType === WIDGET_TYPE.LIVE_TV_STREAM
        }
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        liveTvDetails={selectedDetails}
        pageDetails={templateDetails}
        setPageDetails={setTemplateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PinAnchorWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.ANCHOR}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinAnchorDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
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
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PollWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.POLL}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pollDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PinPlaylistWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_PLAYLIST}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinPlaylistDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <QuoteWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_COMMENT}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        quoteDetails={selectedDetails}
        pageDetails={templateDetails}
        setPageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PinEmbedWidgetModal
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_EMBED}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        pinEmbedDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PinAdsWidgetModel
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_ADS}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        adsDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
      />

      <PinBanner 
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_BANNER} 
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
        type={"TEMPLATE"}
      />


      <TemplateCreateModel
        mode={mode}
        pageDetails={templateDetails}
        handleModalClose={handleModalClose}
        getTamplateList={getTemplateDetails}
      />


      <WidgetMultiSection
        open={selectedDetails?.widgetType === WIDGET_TYPE.PIN_CONTENT || selectedDetails?.widgetType === WIDGET_TYPE.PIN_SHORTCODE}
        mode={saveMode}
        handleClose={handleWidgetModalClose}
        widgetDetails={selectedDetails}
        pageDetails={templateDetails}
        getPageDetails={getTemplateDetails}
        type={"TEMPLATE"}
      />

      <CopySection mode={copySectionMode} handleModalClose={() => {
        setCopySectionMode(false)
      }} pageDetails={templateDetails} getPageDetails={getTemplateDetails} />


      <RepublicSpinner open={loading} />
    </>
  )
}

export default UpdateTemplate
