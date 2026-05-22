import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { v4 as uuid } from 'uuid'
import { SAVE_MODE } from 'src/utils/Constants'

export const useUpsertInshortModal = props => {
    // ** Props
    const { mode, inshortDetails, setInshortDetails, selectedInshort, handleClose } = props

    // ** Methods
    const onSubmit = formData => {
        if (mode === SAVE_MODE.CREATE) {
            let updatedInshortDetails = [
                {
                    id: uuid(),
                    title: formData.inshortTitle
                },
                ...inshortDetails
            ]

            setInshortDetails(updatedInshortDetails)
        } else if (mode === SAVE_MODE.UPDATE) {
            const updatedInshort = {
                ...selectedInshort,
                title: formData.inshortTitle,
            }

            let updatedInshortDetails = inshortDetails.map(eachDescription => {
                if (
                    (eachDescription?._id ?? eachDescription?.id) === (selectedInshort?._id ?? selectedInshort?.id)
                ) {
                    return updatedInshort
                } else {
                    return eachDescription
                }
            })

            setInshortDetails(updatedInshortDetails)
        }

        resetValues()
        handleClose()
    }

    const resetValues = () => {
        reset(() => ({
            inshortTitle: '',
        }))
    }

    useEffect(() => {
        if (selectedInshort) {
            setValue('inshortTitle', selectedInshort?.title)
        }
    }, [selectedInshort])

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
