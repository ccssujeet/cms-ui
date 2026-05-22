import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { CREATE_SPONSOR, UPDATE_SPONSOR } from "src/services/http/EndPoints"
import { postApiCall, putApiCall } from "src/services/http/HttpClient"
import { MODULE } from "src/translations/constants"
import { useTranslation } from "src/translations/useTranslate"
import { isNonEmptyObject } from "src/utils"
import { SAVE_MODE } from "src/utils/Constants"

const useSponsorUpsertModal = (props) => {

    // ** Props
    const { mode, onClose, selectedSponsor, setRefreshSponsorList } = props

    // ** Variables
    const initialSponsors = [{
        key: 1,
        link: "",
        filepath: "",
        sponsoredName: "",
        status: true
    }]

    // ** States
    const [loading, setLoading] = useState(false)
    const [scrollToEnd, setScrollToEnd] = useState(false)
    const [mediaModalType, setMediaModalType] = useState()
    const [sponsors, setSponsors] = useState(initialSponsors)
    const [pickedMedia, setPickedMedia] = useState({ image: {} })
    const [pickedSponsorIndex, setPickedSponsorIndex] = useState()
    const dragToEndRef = useRef(null)

    // ** Custom hook
    const sponsorTransaltion = useTranslation(MODULE.sponsorManager)

    // ** Methods
    const scrollToBottom = () => {
        dragToEndRef?.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const handleModalClose = () => {
        setSponsors(initialSponsors)
        reset({
            title: '',
            status: true,
            ...sponsors?.reduce((acc, _, index) => {
                acc[`sponsoredName${index}`] = ''
                acc[`link${index}`] = ''
                acc[`filepath${index}`] = ''
                acc[`status${index}`] = true

                return acc
            }, {})
        })

        onClose()
    }

    const handleMediaUpload = (mode, pickedMedia) => {
        setMediaModalType(undefined) //Close Media Modal
        setValue(`filepath${pickedSponsorIndex}`, pickedMedia?.image?.filePath)
        setSponsors((prevState) => {
            return prevState.map((sponsor, index) => {
                if (index === pickedSponsorIndex) {
                    return {
                        ...sponsor,
                        filepath: pickedMedia?.image?.filePath
                    }
                }

                return sponsor
            })
        })
    }

    const handleMediaModalClose = () => {
        setMediaModalType(undefined)
    }

    const handleAddSponsor = () => {
        setSponsors([...sponsors, {
            key: sponsors.length + 1,
            link: "",
            filepath: "",
            sponsoredName: "",
            status: true
        }])

        setValue(`sponsoredName${sponsors.length}`, '')
        setValue(`link${sponsors.length}`, '')
        setValue(`filepath${sponsors.length}`, '')
        setValue(`status${sponsors.length}`, true)

        setScrollToEnd(!scrollToEnd)
    }

    const handleRemoveSponsor = (index) => {
        setSponsors((prevState) => {
            const updatedSponsors = prevState.filter((_, i) => i !== index);

            // Shift form field values for remaining sponsors
            for (let i = index; i < updatedSponsors.length; i++) {
                setValue(`sponsoredName${i}`, updatedSponsors[i]?.sponsoredName || "");
                setValue(`link${i}`, updatedSponsors[i]?.link || "");
                setValue(`filepath${i}`, updatedSponsors[i]?.filepath || "");
                setValue(`status${i}`, updatedSponsors[i]?.status || "");
            }

            return updatedSponsors;
        });
    };

    const onSubmit = () => {
        if (mode === SAVE_MODE.CREATE) {
            createSponsorHandler()
        } else if (mode === SAVE_MODE.UPDATE) {
            updateSponsorHandler()
        }
    }

    const createSponsorHandler = () => {
        setLoading(true)

        const generateRequestBody = () => {
            return {
                title: getValues('title'),
                status: getValues('sponsoredStatus'),
                sponsoredList: sponsors.map((_, index) => {
                    return {
                        sponsoredName: getValues(`sponsoredName${index}`),
                        filepath: getValues(`filepath${index}`),
                        link: getValues(`link${index}`),
                        status: getValues(`status${index}`)
                    }
                })
            }
        }

        const responseHandler = {
            onResponseSuccess() {
                setLoading(false)
                setRefreshSponsorList(true)
                handleModalClose()
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        postApiCall(CREATE_SPONSOR, generateRequestBody(), responseHandler)
    }

    const updateSponsorHandler = () => {
        setLoading(true)

        const generateRequestBody = () => {
            return {
                title: getValues('title'),
                status: getValues('sponsoredStatus'),
                sponsoredList: sponsors.map((_, index) => {
                    return {
                        sponsoredName: getValues(`sponsoredName${index}`),
                        filepath: getValues(`filepath${index}`),
                        link: getValues(`link${index}`),
                        status: getValues(`status${index}`)
                    }
                })
            }
        }

        const responseHandler = {
            onResponseSuccess() {
                setLoading(false)
                setRefreshSponsorList(true)
                handleModalClose()
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }

        putApiCall(UPDATE_SPONSOR(selectedSponsor?._id), generateRequestBody(), responseHandler)
    }

    const initUseFormFields = () => {
        setValue('title', selectedSponsor?.title)
        setValue('sponsoredStatus', selectedSponsor?.status)
        selectedSponsor?.sponsoredList?.forEach((eachSponsor, index) => {
            setValue(`sponsoredName${index}`, eachSponsor?.sponsoredName)
            setValue(`link${index}`, eachSponsor?.link)
            setValue(`filepath${index}`, eachSponsor?.filepath) //TODO Ask Niraj to provide the correct path
            setValue(`status${index}`, eachSponsor?.status)
        })
    }

    // ** Hooks
    var {
        control,
        handleSubmit,
        formState: { errors },
        getValues,
        setValue,
        reset
    } = useForm({})

    useEffect(() => {
        if (isNonEmptyObject(selectedSponsor)) {

            setSponsors(selectedSponsor?.sponsoredList)

            initUseFormFields()
        }
    }, [selectedSponsor])

    useEffect(() => {
        scrollToBottom()
    }, [scrollToEnd])

    return {
        loading,

        handleSubmit,
        control,
        errors,
        onSubmit,

        sponsorTransaltion,

        createSponsorHandler,

        sponsors,
        setSponsors,

        mediaModalType,
        setMediaModalType,

        pickedMedia,
        setPickedMedia,

        handleMediaUpload,
        handleMediaModalClose,

        handleAddSponsor,
        handleRemoveSponsor,

        dragToEndRef,

        handleModalClose,

        pickedSponsorIndex,
        setPickedSponsorIndex
    }


}

export default useSponsorUpsertModal