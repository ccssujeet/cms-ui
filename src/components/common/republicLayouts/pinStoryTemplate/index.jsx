import { getFullImageUrl, getLatestMaxStoriesCount, isNonEmptyArray } from 'src/utils'
import CardWithImage from '../CardWithImage'
import SmallCard from '../SmallCard'
import BannerImageCard from '../bannerImageCard'
import { Chip, Divider, Grid, Stack, Typography } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { CARD_TEMPLATE_TYPE, WIDGET_TYPE } from '../../../../utils/Constants'
import { pageManagerConfig, sizes } from 'src/components/pageManager/Constants'
import { useAuth } from 'src/hooks/useAuth'
import { getContent } from 'src/components/pageManager/utils'
import SwitchesCustomized from '../../switcher'

const PinStoryTemplate = props => {

  // ** Props
  const { sectionInfo, cardType, style, actionUpdate, actionDelete, pageType, shiftWidgetPosition, performUpdateSectionStatus } = props

  // ** Custom hooks
  const { role } = useAuth()?.user

  const TemplateLayout = () => {
    const RepublicCard = props => {
      const { pinStoryInfo, dataIndex, customStyle } = props
      const title = pinStoryInfo?.mid_heading || pinStoryInfo?.small_heading || pinStoryInfo?.long_heading || pinStoryInfo?.story_line || 'No headline assigned'

      if (cardType === CARD_TEMPLATE_TYPE.smallCard) {
        return <SmallCard style={{ ...style, ...customStyle }} key={dataIndex} index={dataIndex} title={title} />
      } else if (cardType === CARD_TEMPLATE_TYPE.cardWithImage) {
        return (
          <CardWithImage
            key={dataIndex}
            title={title}
            imgSrc={pinStoryInfo?.image ? getFullImageUrl(pinStoryInfo?.image) : pinStoryInfo?.image}
            style={{ ...style, ...customStyle }}
          />
        )
      } else if (cardType === CARD_TEMPLATE_TYPE.bannerImageCard) {
        return (
          <BannerImageCard
            key={dataIndex}
            title={title}
            style={{ ...style, ...customStyle }}
            imgSrc={pinStoryInfo?.image ? getFullImageUrl(pinStoryInfo?.image) : pinStoryInfo?.image}
          />
        )
      }
    }

    if (isNonEmptyArray(sectionInfo?.groupPin) && sectionInfo?.widgetType === WIDGET_TYPE?.PIN_GROUP) {
      return sectionInfo?.groupPin?.filter((eachWidget) => {

        const widgetType = Object.values(WIDGET_TYPE)?.find(
          eachWidgetType => eachWidgetType?.type === eachWidget?.widgetType)?.type

        return pageManagerConfig(role, widgetType)?.page.actions.allowVisibilityToggle

      })?.map((eachWidget, index) => {
        const selectedWidget = {
          ...eachWidget,
          widgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === eachWidget?.widgetType
          ),
          parentWidgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === sectionInfo.widgetType?.type
          ),
          parentWidgetId: sectionInfo?._id,
          sectionDetails: eachWidget,
          toggleStatus: (checked, sectionInfo) => {
            if (performUpdateSectionStatus) {
              performUpdateSectionStatus(checked, sectionInfo)
            }
          },
        }

        return (
          <Grid item key={eachWidget?._id} xs={sizes[eachWidget?.dGrid]} alignItems={"center"}>
            <Stack
              key={selectedWidget?._id}
              gap={10}
              overflow={'auto'}
              direction={'column'}
              alignItems={'center'}
              width={'100%'}
            >
              <>
                <Stack
                  direction="row"
                  alignItems={'center'}
                  divider={<Divider orientation="vertical" flexItem />}
                  spacing={2}
                >
                  <Chip
                    key={selectedWidget._id}
                    label={`${(selectedWidget?.title || 'No title')} ${selectedWidget?.name ? `- ${selectedWidget?.name}` : ''}`}
                    sx={{ fontSize: 18, p: 5 }}
                    onDelete={
                      pageManagerConfig(role)?.[pageType]?.actions.update.section.subSection.allowed
                        ? () => {
                          if (actionUpdate) {
                            actionUpdate(selectedWidget)
                          }
                        }
                        : null
                    }

                    // Edit Icon
                    deleteIcon={
                      pageManagerConfig(role, selectedWidget?.widgetType?.type)?.[pageType]?.actions.update.section.subSection.allowed ? (
                        <Icon icon='line-md:edit-twotone' />
                      ) : <></>
                    }
                    icon={
                      sectionInfo?.groupPin.length > 1 &&
                      pageManagerConfig(role, selectedWidget?.widgetType?.type)?.[pageType]?.actions.delete.section.subSection.allowed && (
                        <Icon
                          icon='line-md:remove'
                          color='#cacad1'
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            if (actionDelete) {
                              actionDelete(selectedWidget)
                            }
                          }}
                        />
                      )
                    }
                  />

                  {
                    pageManagerConfig(role)?.[pageType]?.actions.subSectionMovability &&
                    <>
                      <Icon cursor={'pointer'} fontSize={20} icon={'mdi:arrow-up-bold'} onClick={() => {
                        if (shiftWidgetPosition) {
                          shiftWidgetPosition(sectionInfo, index, "UP")
                        }
                      }} />
                      <Icon cursor={'pointer'} fontSize={20} icon={'mdi:arrow-down-bold'} onClick={() => {
                        if (shiftWidgetPosition) {
                          shiftWidgetPosition(sectionInfo, index, "DOWN")
                        }
                      }} />
                    </>
                  }
                  {
                    pageManagerConfig(role)?.[pageType].actions.allowVisibilityToggle && (
                      <SwitchesCustomized
                        checked={selectedWidget?.status}
                        handleOnChange={checked => {
                          selectedWidget?.toggleStatus(checked, selectedWidget)
                        }}
                      />
                    )
                  }

                </Stack>
              </>

              {getContent(selectedWidget, () => { actionUpdate(selectedWidget) }, () => { actionDelete(selectedWidget) }, sectionInfo)}
            </Stack>
          </Grid>

        )
      })
    } else if (sectionInfo?.widgetType === WIDGET_TYPE?.PIN_WIDGET) {
      let pinStories = sectionInfo?.pinStories
        ?.concat(Array.from(Array(getLatestMaxStoriesCount(sectionInfo?.maxStories, sectionInfo?.pinStories?.length))))
        ?.map((eachPinStory, index) => {
          return <RepublicCard key={index} pinStoryInfo={eachPinStory} dataIndex={++index} />
        })

      let groupPin = sectionInfo?.groupPin?.map(eachWidget => {
        const selectedWidget = {
          ...eachWidget,
          widgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === eachWidget?.widgetType
          ),
          parentWidgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === sectionInfo.widgetType?.type
          ),
          parentWidgetId: sectionInfo?._id
        }

        return (
          <Stack
            key={selectedWidget?._id}
            direction={'column'}
            overflow={'auto'}
            gap={10}
            alignItems={'center'}
            width={'30%'}
            minWidth={'30%'}
          >
            <Chip
              key={selectedWidget._id}
              label={selectedWidget?.title}
              sx={{ fontSize: 18, p: 5 }}
              onDelete={
                pageManagerConfig(role)?.[pageType]?.actions.update.section.subSection.allowed
                  ? () => {
                    if (actionUpdate) {
                      actionUpdate(selectedWidget)
                    }
                  }
                  : null
              }
              deleteIcon={
                pageManagerConfig(role)?.[pageType]?.actions.update.section.subSection.allowed && (
                  <Icon icon='line-md:edit-twotone' />
                )
              }
              icon={
                sectionInfo?.groupPin.length > 1 &&
                pageManagerConfig(role)?.[pageType]?.actions.delete.section.subSection.allowed && (
                  <Icon
                    icon='line-md:remove'
                    color='#cacad1'
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      if (actionDelete) {
                        actionDelete(selectedWidget)
                      }
                    }}
                  />
                )
              }
            />
            {selectedWidget?.pinStories
              ?.concat(
                Array.from(
                  Array(getLatestMaxStoriesCount(selectedWidget?.maxStories, selectedWidget?.pinStories?.length))
                )
              )
              ?.map((eachPinStory, index) => {
                return <RepublicCard key={index} pinStoryInfo={eachPinStory} dataIndex={++index} />
              })}
          </Stack>
        )
      })

      return (
        <>
          <Grid container gap={2}>
            <Grid item><Stack direction={'row'} overflow={'auto'} gap={2} width={'100%'}>{pinStories}</Stack></Grid>
            <Grid item ><Typography variant='h6' fontSize={20} sx={{ 'margin-bottom': '20px' }}>In-widget : </Typography><Stack direction={'row'} overflow={'auto'} gap={2} width={'100%'}>{groupPin}</Stack></Grid>
          </Grid>
        </>
      )
    } else {
      return sectionInfo?.pinStories
        ?.concat(Array.from(Array(getLatestMaxStoriesCount(sectionInfo?.maxStories, sectionInfo?.pinStories?.length))))
        ?.map((eachPinStory, index) => {
          return <RepublicCard key={index} pinStoryInfo={eachPinStory} dataIndex={++index} />
        })
    }
  }

  return <TemplateLayout />
}

export default PinStoryTemplate
