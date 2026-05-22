import { getFullImageUrl, getLatestMaxStoriesCount, isNonEmptyArray } from 'src/utils'
import CardWithImage from '../CardWithImage'
import SmallCard from '../SmallCard'
import BannerImageCard from '../bannerImageCard'
import { Chip, Stack } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { CARD_TEMPLATE_TYPE, WIDGET_TYPE } from '../../../../utils/Constants'

const PinPlaylistTemplate = props => {
  const { sectionInfo, cardType, style, actionUpated } = props

  const TemplateLayout = () => {
    // Cards
    const RepublicCard = props => {
      const { pinPlaylistInfo, dataIndex } = props

      if (cardType === CARD_TEMPLATE_TYPE.smallCard) {
        return <SmallCard style={style} key={dataIndex} index={dataIndex} title={pinPlaylistInfo?.name} />
      } else if (cardType === CARD_TEMPLATE_TYPE.cardWithImage) {
        return (
          <CardWithImage
            key={dataIndex}
            title={pinPlaylistInfo?.name}
            imgSrc={
              pinPlaylistInfo?.promo_small
                ? getFullImageUrl(pinPlaylistInfo?.promo_small)
                : pinPlaylistInfo?.promo_small
            }
            style={style}
          />
        )
      } else if (cardType === CARD_TEMPLATE_TYPE.bannerImageCard) {
        return (
          <BannerImageCard
            key={dataIndex}
            title={pinPlaylistInfo?.name}
            style={style}
            imgSrc={
              pinPlaylistInfo?.image?.filePath
                ? getFullImageUrl(pinPlaylistInfo?.image?.filePath)
                : pinPlaylistInfo?.image?.filePath
            }
          />
        )
      }
    }

    if (isNonEmptyArray(sectionInfo?.groupPin) && sectionInfo?.widgetType === WIDGET_TYPE?.PIN_GROUP) {
      return sectionInfo?.groupPin?.map(eachWidget => {
        const selectedWidget = {
          ...eachWidget,
          widgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === eachWidget?.widgetType
          ),
          parentWidgetType: Object.values(WIDGET_TYPE).find(
            eachWidgetType => eachWidgetType?.type === sectionInfo.widgetType?.type
          )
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
              onDelete={() => {
                if (actionUpated) {
                  actionUpated(selectedWidget)
                }
              }}
              deleteIcon={<Icon icon='line-md:edit-twotone' />}
            />
            {selectedWidget?.pinPlaylist
              ?.concat(
                Array.from(
                  Array(getLatestMaxStoriesCount(selectedWidget?.maxStories, selectedWidget?.pinPlaylist?.length))
                )
              )
              ?.map((eachPinStory, index) => {
                return <RepublicCard key={index} pinPlaylistInfo={eachPinStory} dataIndex={++index} />
              })}
          </Stack>
        )
      })
    } else {
      return sectionInfo?.pinPlaylist
        ?.concat(Array.from(Array(getLatestMaxStoriesCount(sectionInfo?.maxStories, sectionInfo?.pinPlaylist?.length))))
        ?.map((eachPinPlaylist, index) => {
          return <RepublicCard key={index} pinPlaylistInfo={eachPinPlaylist} dataIndex={++index} />
        })
    }
  }

  return <TemplateLayout />
}

export default PinPlaylistTemplate
