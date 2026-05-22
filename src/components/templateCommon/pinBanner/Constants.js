import { commonFieldConfig } from "src/components/templateManager/Constants"
import { InputTypes } from "src/utils/Constants"
import { v4 as uuid } from 'uuid'



export const generatePinBannerJson = ({ image, buttonUrl, buttonText, activeImage, videoSourceUrl, videoId, videoImage }) => {

    return {
        id: uuid(),
        fields: [
            {
                visibility: true,
                disabled: false,
                value: { id: videoId, image: videoImage, source_url: videoSourceUrl },
                display: 'Video',
                name: `video`,
                rules: { required: 'Video Image is required' },
                requestKey: 'image',
                type: InputTypes.VIDEO
            },
            {
                visibility: true,
                disabled: false,
                image: 'image',
                display: 'Mobile Banner',
                name: `image`,
                rules: { 
                    required: 'Mobile Banner image is required'
                },
                requestKey: 'image',
                value: image,
                type: InputTypes.IMAGE,
            },
            {
                value: activeImage,
                visibility: true,
                display: 'Desktop Banner',
                key: 'activeImage',
                name: 'activeImage',
                rules: {
                    required: 'Desktop banner image is required'
                },
                type: InputTypes.IMAGE,
            },
            {
                value: buttonUrl,
                visibility: true,
                display: 'Button Url',
                key: 'buttonUrl',
                name: 'buttonUrl',
                rules: {
                    required: 'Url is required'
                },
                type: InputTypes.TEXT
            },
            {
                value: buttonText,
                visibility: true,
                display: 'Button Text',
                key: 'buttonText',
                name: `buttonText`,
                rules: {
                    required: 'buttonText is required'
                },
                type: InputTypes.TEXT
            }
        ]
    }
}


export const getFormFields = (mode, translation, bannerInfo = []) => {
    const formFieldsTranslation = translation?.formField

    return {
        ...commonFieldConfig(mode, formFieldsTranslation),
        bannerInfo: bannerInfo
    }
}
