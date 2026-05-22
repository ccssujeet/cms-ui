import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { CREATE_REDIRECT_URL, UPDATE_HELP_CENTER_QnA, UPDATE_REDIRECT_URL } from "src/services/http/EndPoints";
import { postApiCall, putApiCall } from "src/services/http/HttpClient";
import { SAVE_MODE } from "src/utils/Constants";

const useRedirectUrlModal = (props) => {
    // ** Props
    const { mode, handleClose, selectedRedirectUrl } = props;

    // ** States
    const [loading, setLoading] = useState(false);

    // ** Form default values
    const defaultValues = {
        srcUrl: '',
        targetUrl: '',
        statusCode: '301',
    };

    // ** Utility function to get path only
    const getPathFromUrl = (url) => {
        try {
            return new URL(url).pathname.slice(1); // Removes leading '/'
        } catch (error) {
            return url; // Return as-is if it's not a valid URL
        }
    };

    // ** Methods
    const handleCloseModal = () => {
        reset(defaultValues);
        if (handleClose) {
            handleClose();
        }
        setLoading(false);
    };

    const performUpsertRedirectUrl = (data) => {
        setLoading(true);

        // Extract path from URLs
        const processedData = {
            ...data,
            srcUrl: getPathFromUrl(data.srcUrl),
            targetUrl: getPathFromUrl(data.targetUrl),
        };

        const responseHandler = {
            onResponseSuccess(response) {
                handleCloseModal();
                toast.success(`${mode.display} successfully`, {
                    position: 'top-center',
                });
            },
            onResponseFailed() {
                handleCloseModal();
            },
            onResponseError() {
                handleCloseModal();
            },
        };

        if (mode === SAVE_MODE.CREATE) {
            postApiCall(CREATE_REDIRECT_URL, processedData, responseHandler);
        } else if (mode === SAVE_MODE.UPDATE) {
            putApiCall(UPDATE_REDIRECT_URL(selectedRedirectUrl?._id), processedData, responseHandler);
        }
    };

    const setInitialValues = () => {
        if (selectedRedirectUrl) {
            reset({
                srcUrl: getPathFromUrl(selectedRedirectUrl.srcUrl),
                targetUrl: getPathFromUrl(selectedRedirectUrl.targetUrl),
                statusCode: selectedRedirectUrl.statusCode || '301',
            });
        }
    };

    // ** Hooks
    const {
        control,
        formState: { errors },
        handleSubmit,
        setValue,
        watch,
        reset
    } = useForm({ defaultValues });

    // ** Set initial values when mode or selectedRedirectUrl changes
    useEffect(() => {
        setInitialValues();
    }, [mode, selectedRedirectUrl]);

    return {
        control,
        errors,
        setValue,
        watch,
        handleSubmit,
        loading,
        setLoading,
        performUpsertRedirectUrl,
        handleCloseModal,
    };
};

export default useRedirectUrlModal;
