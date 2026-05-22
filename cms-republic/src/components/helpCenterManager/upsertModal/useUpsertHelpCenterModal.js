import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { CREATE_HELP_CENTER_QnA, UPDATE_HELP_CENTER_QnA } from "src/services/http/EndPoints"
import { postApiCall, putApiCall } from "src/services/http/HttpClient"
import { SAVE_MODE } from "src/utils/Constants"
import { formFields } from "./constants"
import { getFullImageUrl } from "src/utils"
import { Icon } from "@iconify/react"

const useUpsertHelpCenterModal = (props) => {
    // ** Props
    const { mode, handleClose, selectedQnA } = props

    // ** States
    const [loading, setLoading] = useState(false)
    const [mediaPreviews, setMediaPreviews] = useState([]);

    // ** Variables
    const defaultValues = {
        question: '',
        answer: '',
        media: [], // Initial value for media field,
        files: [],
        isActive: true
    }

    // ** Methods
    const handleCloseModal = () => {
        reset(defaultValues)
        if (handleClose) {
            handleClose()
        }
        setLoading(false)
    }

    const handleFileChange = (files) => {
        const previews = [];
        Array.from(files).forEach((file) => {
            const fileURL = URL.createObjectURL(file);
            previews.push({
                url: fileURL,
                type: file.type,
                name: file.name,
            });
        });

        setMediaPreviews(prevValue => [...prevValue, ...previews]);
    };

    const renderMediaPreview = (file) => {
        const { type, url, name } = file;
        const fileURL = url?.includes('blob') ? url : getFullImageUrl(url, true);

        return (
            <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
                    <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{name}</p>
                    <Icon icon={"maki:cross"} cursor={'pointer'} onClick={() => {
                        setMediaPreviews(mediaPreviews.filter(media => media.url !== url))
                        setValue(formFields.media.name, watch(formFields.media.name).filter(media => media.url !== url))
                    }} />
                </div>

                {type?.startsWith("image/") && (
                    
                    // fix below line to display image
                    <img src={fileURL} alt={name} style={{ maxWidth: "100%", marginBottom: "0.5rem" }} />
                )}
                {type?.startsWith("video/") && (
                    <video controls src={fileURL} style={{ maxWidth: "100%", marginBottom: "0.5rem" }} />
                )}
                {type === "application/pdf" && (
                    <object
                        data={fileURL}
                        type="application/pdf"
                        width="100%"
                        height="500px"
                        aria-label={name}
                        style={{ marginBottom: "0.5rem" }}
                    >
                        <p>Your browser does not support PDFs. <a href={fileURL}>Download the PDF</a>.</p>
                    </object>
                )}
                {!(type?.startsWith("image/") || type?.startsWith("video/") || type === "application/pdf") && (
                    <p>
                        <a href={fileURL} download>{name}</a>
                    </p>
                )}
            </div>
        );
    };

    const generateRequestBody = QnAInfo => {
        const formData = new FormData();
        formData.append('question', QnAInfo[formFields.question.name]);
        formData.append('answer', QnAInfo[formFields.answer.name]);
        formData.append('isActive', QnAInfo[formFields.isActive.name]);
        
        // Handle newly uploaded media files
        let media = [];
        QnAInfo[formFields.media.name]?.forEach((file) => {
            if (file instanceof File) {
                formData.append(`files`, file);
            } else {
                media.push(file);
            }
        });

        formData.append('media', JSON.stringify(media));

        return formData;
    }

    const performUpsertQnA = formData => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                handleCloseModal()
                toast.success(`${mode.display} successfully `, {
                    position: 'top-center'
                })
            },
            onResponseFailed() {
                handleCloseModal()
            },
            onResponseError() {
                handleCloseModal()
            }
        }
        if (mode === SAVE_MODE.CREATE) {
            postApiCall(CREATE_HELP_CENTER_QnA, generateRequestBody(formData), responseHandler, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
        } else if (mode === SAVE_MODE.UPDATE) {
            putApiCall(UPDATE_HELP_CENTER_QnA(selectedQnA?._id), generateRequestBody(formData), responseHandler, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })
        }
    }

    const setInitialValues = () => {
        Object.values(formFields).forEach(field => {
            setValue(field.name, selectedQnA[field.name])
        })

        // ** Set initial media files if available
        if (selectedQnA?.media && Array.isArray(selectedQnA.media)) {
            const initialMediaPreviews = selectedQnA?.media?.map((media) => ({
                url: media?.url,
                type: media?.type,
                name: media?.name
            }));
            setMediaPreviews(initialMediaPreviews);
        }
    }

    // ** Hooks
    const {
        control,
        formState: { errors },
        handleSubmit,
        setValue,
        watch,
        reset
    } = useForm({ defaultValues })

    useEffect(() => {
        if (mode && selectedQnA) {
            setInitialValues()
        }
    }, [mode])

    return {
        control,
        errors,
        setValue,
        watch,
        handleSubmit,

        loading,
        setLoading,

        performUpsertQnA,

        handleCloseModal,

        mediaPreviews,
        handleFileChange,
        renderMediaPreview
    }
}

export default useUpsertHelpCenterModal