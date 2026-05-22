import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'
import { SAVE_MODE } from 'src/utils/Constants'

export const useUpsertQuestionnaireFaqModal = props => {
    // ** Props
    const { mode, questionnaireFaqDetails, setQuestionnaireFaqDetails, selectedQuestionnaireFaq, handleClose } = props

    // ** Methods
    const onSubmit = formData => {
        if (mode === SAVE_MODE.CREATE) {
            let updatedQuestionnaireFaqDetails = [
                {
                    id: uuid(),
                    question: formData.question,
                    answer: formData.answer
                },
                ...questionnaireFaqDetails
            ]

            setQuestionnaireFaqDetails(updatedQuestionnaireFaqDetails)
        } else if (mode === SAVE_MODE.UPDATE) {
            const updatedQuestionnaireFaq = {
                ...selectedQuestionnaireFaq,
                question: formData.question,
                answer: formData.answer
            }

            let updatedQuestionnaireFaqDetails = questionnaireFaqDetails.map(eachDescription => {
                if (
                    (eachDescription?._id ?? eachDescription?.id) === (selectedQuestionnaireFaq?._id ?? selectedQuestionnaireFaq?.id)
                ) {
                    return updatedQuestionnaireFaq
                } else {
                    return eachDescription
                }
            })

            setQuestionnaireFaqDetails(updatedQuestionnaireFaqDetails)
        }

        resetValues()
        handleClose()
    }

    const resetValues = () => {
        reset(() => ({
            question: '',
            answer: ''
        }))
    }

    useEffect(() => {
        if (selectedQuestionnaireFaq) {
            setValue('question', selectedQuestionnaireFaq?.question)
            setValue('answer', selectedQuestionnaireFaq?.answer)
        }
    }, [selectedQuestionnaireFaq])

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
