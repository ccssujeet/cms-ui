
import PinAnchorTemplate from 'src/components/common/republicLayouts/pinAnchorTemplate'
import PinPlaylistTemplate from 'src/components/common/republicLayouts/pinPlaylistTemplate'
import QuoteCard from 'src/components/common/republicLayouts/quoteCard'
import PinEmbedCodeTemplate from 'src/components/common/republicLayouts/pinEmbedTemplate'
import { CARD_TEMPLATE_TYPE, PAGE_TYPE, WIDGET_TYPE } from 'src/utils/Constants'
import PinStoryTemplate from '../common/republicLayouts/pinStoryTemplate'
import { Stack } from '@mui/material'
import Poll from '../common/republicLayouts/poll'
import LiveTv from '../common/republicLayouts/liveTv'
import { minWidth, sizes } from './Constants'
import AdCard from '../common/republicLayouts/adCard'
import SeoFooterTemplate from '../common/republicLayouts/seoFooterTemplate'

export const getContent = (sectionInfo, handleWidgetModalOpen, confirmDeleteActionHandler, parentSectionInfo, shiftWidgetPosition, performUpdateSectionStatus) => {
    if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_GROUP) {
        return (
            <PinStoryTemplate
                pageType={PAGE_TYPE.PAGE.key}
                sectionInfo={sectionInfo}
                cardType={CARD_TEMPLATE_TYPE.cardWithImage}
                actionUpdate={handleWidgetModalOpen}
                actionDelete={confirmDeleteActionHandler}
                shiftWidgetPosition={shiftWidgetPosition}
                performUpdateSectionStatus={performUpdateSectionStatus}
                style={{ minWidth: minWidth[sectionInfo?.dGrid], width: '100%' }}
            />
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_STORIES) {
        return (
            <Stack direction={'row'} overflow={'auto'} width={'100%'}>
                <PinStoryTemplate
                    pageType={PAGE_TYPE.PAGE.key}
                    sectionInfo={sectionInfo}
                    cardType={CARD_TEMPLATE_TYPE.cardWithImage}
                    actionUpdate={handleWidgetModalOpen}
                    actionDelete={confirmDeleteActionHandler}
                    style={{ minWidth: minWidth?.[parentSectionInfo?.dGrid || 3]?.[sectionInfo?.dGrid], width: "100%" }}
                />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_WIDGET) {
        return (
            <PinStoryTemplate
                pageType={PAGE_TYPE.PAGE.key}
                sectionInfo={sectionInfo}
                cardType={CARD_TEMPLATE_TYPE.cardWithImage}
                actionUpdate={handleWidgetModalOpen}
                actionDelete={confirmDeleteActionHandler}
                style={{ minWidth: '30%', width: '100%' }}
            />
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.ANCHOR) {
        return (
            <Stack direction={'row'} overflow={'auto'} gap={2} width={'100%'}>
                <PinAnchorTemplate
                    sectionInfo={sectionInfo}
                    cardType={CARD_TEMPLATE_TYPE.bannerImageCard}
                    style={{ minWidth: '30%', width: '30%' }}
                />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.POLL) {
        return (
            <Poll
                title={sectionInfo?.title}
                hashtag={sectionInfo?.pinPoll?.hashtag}
                question={sectionInfo?.pinPoll?.question}
                options={sectionInfo?.pinPoll?.options}
            />
        )
    } else if (
        sectionInfo?.widgetType === WIDGET_TYPE.LIVE_TV ||
        sectionInfo?.widgetType === WIDGET_TYPE.LIVE_TV_STREAM
    ) {
        return (
            <Stack justifyContent={'center'} sx={{}}>
                <LiveTv liveTvData={sectionInfo} />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_PLAYLIST) {
        return (
            <Stack direction={'row'} overflow={'auto'} gap={2} width={'100%'}>
                <PinPlaylistTemplate
                    sectionInfo={sectionInfo}
                    cardType={CARD_TEMPLATE_TYPE.bannerImageCard}
                    actionUpdate={handleWidgetModalOpen}
                    actionDelete={confirmDeleteActionHandler}
                    style={{ minWidth: '30%', width: '30%' }}
                />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_COMMENT) {
        return (
            <Stack direction={'row'} justifyContent={'center'}>
                <QuoteCard details={sectionInfo} />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_EMBED) {
        return (
            <Stack width={'100%'} direction={'row'} justifyContent={'center'}>
                <PinEmbedCodeTemplate details={sectionInfo} gridXs={sizes[sectionInfo?.dGrid]} />
            </Stack>
        )
    }
    else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_ADS) {
        return (
            <Stack width={'100%'} direction={'row'} justifyContent={'center'}>
                <AdCard sectionInfo={sectionInfo} />
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_CONTENT) {
        return (
            <Stack width={'100%'} direction={'row'} justifyContent={'center'}>
                HTML content
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_SHORTCODE) {
        return (
            <Stack width={'100%'} direction={'row'} justifyContent={'center'}>
                {sectionInfo?.shortCode}
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.PIN_BANNER) {
        return (
            <Stack width={'100%'} direction={'row'} justifyContent={'center'}>
                Banner component
            </Stack>
        )
    } else if (sectionInfo?.widgetType === WIDGET_TYPE.SEO_FOOTER) {
        return (
            <SeoFooterTemplate
                pageType={PAGE_TYPE.PAGE.key}
                sectionInfo={sectionInfo}
                sizes={sizes}
                style={{ minWidth: minWidth[sectionInfo?.dGrid], width: '100%' }}
            />
        )
    }
}