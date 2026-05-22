import { getFullImageUrl, getLatestMaxStoriesCount } from 'src/utils'
import CardWithImage from '../CardWithImage'
import BannerImageCard from '../bannerImageCard'

import { CARD_TEMPLATE_TYPE } from 'src/utils/Constants'

const PinAnchorTemplate = props => {
  const { sectionInfo, cardType, style } = props

  const TemplateLayout = () => {
    const RepublicCard = props => {
      const { pinAnchorInfo, dataIndex } = props

      if (cardType === CARD_TEMPLATE_TYPE.cardWithImage) {
        return (
          <CardWithImage
            key={dataIndex}
            title={pinAnchorInfo?.anchor_name}
            imgSrc={
              pinAnchorInfo?.image?.filePath
                ? getFullImageUrl(pinAnchorInfo?.image?.filePath)
                : pinAnchorInfo?.image?.filePath
            }
            style={style}
          />
        )
      } else if (cardType === CARD_TEMPLATE_TYPE.bannerImageCard) {
        return (
          <BannerImageCard
            key={dataIndex}
            title={pinAnchorInfo?.anchor_name}
            style={style}
            imgSrc={
              pinAnchorInfo?.image?.filePath
                ? getFullImageUrl(pinAnchorInfo?.image?.filePath)
                : pinAnchorInfo?.image?.filePath
            }
          />
        )
      }
    }

    return sectionInfo?.anchor
      ?.concat(Array.from(Array(getLatestMaxStoriesCount(sectionInfo?.maxStories, sectionInfo?.anchor?.length))))
      ?.map((eachPinAnchor, index) => {
        return <RepublicCard key={index} pinAnchorInfo={eachPinAnchor} dataIndex={++index} />
      })
  }

  return <TemplateLayout />
}

export default PinAnchorTemplate
