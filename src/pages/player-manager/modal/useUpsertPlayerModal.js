import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { CREATE_PLAYER, UPDATE_PLAYER } from "src/services/http/EndPoints"
import { postApiCall, putApiCall } from "src/services/http/HttpClient"
import { isNonEmptyObject } from "src/utils"
import { VAST_ADS_TYPE } from "src/utils/Constants"

const useUpsertPlayerModal = (props) => {

    // ** Props
    const { mode, selectedPlayer, onClose = () => { }, setRefreshPlayerList } = props

    const initialVastAdsValue = [
        {
            tagURL: '',
            timeOffset: '',
            type: VAST_ADS_TYPE?.PRE_ROLL.value
        }
    ]

    // ** States
    const [vastAds, setVastAds] = useState(initialVastAdsValue)

    // ** Variables
    const defaultValues = {
        ...vastAds?.reduce((result, eachItem, index) => {
            let count = index + 1

            result[`tagURL${count}`] = eachItem?.tagURL ?? ''
            result[`timeOffset${count}`] = eachItem?.timeOffset ?? ''
            result[`type${count}`] = eachItem?.type ?? ''

            return result
        }, {}),
        isMute: false,
        isAdsEnabled: false,
        isAutoPlay: false,
        pauseAds: false
    }

    // Methods
    const onModalClose = () => {
        setVastAds(initialVastAdsValue)
        reset({
            isMute: false,
            isAdsEnabled: false,
            isAutoPlay: false,
            pauseAds: false,
            ...vastAds?.reduce((result, _, index) => {
                let count = index + 1

                result[`tagURL${count}`] = ''
                result[`timeOffset${count}`] = ''
                result[`type${count}`] = ''

                return result
            }, {})
        })
        onClose()
    }

    const getAdsCount = (type) => {
        if (type) {

            return vastAds?.filter(eachAd => eachAd?.type === type)?.length
        }

        return vastAds?.filter(eachAd => eachAd?.type === type)?.length
    }

    const addVastAd = () => {
        setVastAds(prev => ([...prev, {
            tagURL: '',
            timeOffset: '',
            type: VAST_ADS_TYPE.MID_ROLL?.value
        }]))
        setValue(`type${vastAds?.length + 1}`, VAST_ADS_TYPE.MID_ROLL?.value)
    }

    const removeVastAd = (removedIndex) => {
        const updateVastAds = vastAds?.filter((_, index) => index !== removedIndex)
        setVastAds([...updateVastAds])
    }

    const onValueChange = (key, value, updateIndex) => {
        const updatedAd = { ...vastAds[updateIndex], [key]: value }
        const updatedAds = vastAds?.map((eachOption, index) => (index === updateIndex ? updatedAd : eachOption))
        setVastAds(updatedAds)
    }

    const generateRequestBody = (formData) => {

        return {
            vastAds: vastAds,
            controls: {
                isMute: formData?.isMute ?? false,
                isAdsEnabled: formData?.isAdsEnabled ?? false,
                isAutoPlay: formData?.isAutoPlay ?? false,
                pauseAds: formData?.pauseAds ?? false
            }
        }
    }

    const createPlayer = (formData) => {
        const responseHandler = {
            onResponseSuccess(response) {
                onModalClose()
                if (setRefreshPlayerList) {
                    setRefreshPlayerList(prevValue => !prevValue)
                }
            },
            onResponseFailed(error) {

            },
            onResponseError() { }
        }

        postApiCall(CREATE_PLAYER, generateRequestBody(formData), responseHandler)
    }

    const updatePlayer = (formData) => {
        const responseHandler = {
            onResponseSuccess(response) {
                onModalClose()
                if (setRefreshPlayerList) {
                    setRefreshPlayerList(prevValue => !prevValue)
                }
            },
            onResponseFailed(error) {

            },
            onResponseError() { }
        }

        putApiCall(UPDATE_PLAYER(selectedPlayer?._id), generateRequestBody(formData), responseHandler)
    }

    // ** Hooks
    useEffect(() => {
        if (isNonEmptyObject(selectedPlayer)) {
            setVastAds(selectedPlayer?.vastAds)

            selectedPlayer?.vastAds?.forEach((eachItem, index) => {
                const count = index + 1
                setValue(`tagURL${count}`, eachItem?.tagURL)
                setValue(`timeOffset${count}`, eachItem?.timeOffset)
                setValue(`type${count}`, eachItem?.type)
            })
            setValue("isMute", selectedPlayer?.controls?.isMute)
            setValue("pauseAds", selectedPlayer?.controls?.pauseAds)
            setValue("isAutoPlay", selectedPlayer?.controls?.isAutoPlay)
            setValue("isAdsEnabled", selectedPlayer?.controls?.isAdsEnabled)
        } else {
            setValue("type1", VAST_ADS_TYPE.PRE_ROLL?.value)
        }
    }, [mode, selectedPlayer])

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        watch,
        setValue
    } = useForm({ defaultValues })


    return {
        createPlayer,
        updatePlayer,

        vastAds,
        setVastAds,
        addVastAd,
        removeVastAd,

        onValueChange,

        control,
        handleSubmit,
        errors,
        reset,
        watch,
        setValue,

        getAdsCount,

        onModalClose
    }
}

export default useUpsertPlayerModal