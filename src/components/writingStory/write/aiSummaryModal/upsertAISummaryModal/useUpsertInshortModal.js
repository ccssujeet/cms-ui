import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { SAVE_MODE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'

export const useUpsertAISummaryModal = props => {
    // ** Props
    const { mode, aiSummaryDetails = [], setAiSummaryDetails, selectedAiSummary, handleClose } = props

    // ** Methods
    const onSubmit = formData => {
        if (mode === SAVE_MODE.CREATE) {
            let updatedAISummaryDetails = [
                {
                    id: uuid(),
                    point: formData.aiSummaryPoint
                },
                ...aiSummaryDetails
            ]

            setAiSummaryDetails(updatedAISummaryDetails)
        } else if (mode === SAVE_MODE.UPDATE) {
            const updatedAISummary = {
                ...selectedAiSummary,
                point: formData.aiSummaryPoint,
            }

            let updatedAISummaryDetails = aiSummaryDetails?.map(eachPoint => {
                if (
                    (eachPoint?._id ?? eachPoint?.id) === (selectedAiSummary?._id ?? selectedAiSummary?.id)
                ) {
                    return updatedAISummary
                } else {
                    return eachPoint
                }
            })

            setAiSummaryDetails(updatedAISummaryDetails)
        }

        resetValues()
        handleClose()
    }

    const resetValues = () => {
        reset(() => ({
            point: '',
        }))
    }

    useEffect(() => {
        if (selectedAiSummary) {
            setValue('aiSummaryPoint', selectedAiSummary?.point)
        }
    }, [selectedAiSummary])

    const {
        control,
        handleSubmit,
        formState: { errors },
        reset,
        setValue
    } = useForm({
        mode: 'onChange',
    })

    return {
        control,
        handleSubmit,
        errors,
        resetValues,
        onSubmit,
    }
}
