


import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { GET_SEO_FOOTER, CREATE_SEO_FOOTER, UPDATE_SEO_FOOTER } from 'src/services/http/EndPoints';
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient';

export default function useSeoFooter(props) {
    const { sourceId, type, completeSlug } = props;

    const [seoFooter, setSeoFooter] = useState([]);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingField, setEditingField] = useState(null); // Track which field is being edited
    
    const [editedFields, setEditedFields] = useState({
        title: '',
        bgColor: '',
        cardBgColor: '',
        primaryColor: '',
    });

    const fieldTitle = {
        title: 'Title',
        bgColor: 'Background Color',
        cardBgColor: 'Card Background Color',
        primaryColor: 'Primary Color',
    }
    
    const handleEditClick = (index, field, currentValue) => {
        setEditingIndex(index);
        setEditingField(field);
        setEditedFields((prev) => ({
            ...prev,
            [field]: currentValue,
        }));
    };

    const handleFieldUpdate = (id, field) => {
        updateSeoFooter(id, { [field]: editedFields[field] });
        setEditingIndex(null);
        setEditingField(null);
    };

    const handleDeleteClick = (id) => {
        updateSeoFooter(id, { isDeleted: true });
    };

    const getSeoFooter = () => {
        getApiCall(GET_SEO_FOOTER(sourceId))
            .then((response) => {
                setSeoFooter(response?.data?.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };

    const addSeoFooter = (data) => {
        const payload = {
            ...data,
            sourceId,
            isActive: true,
            type,
            completeSlug,
        };

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success(`Footer Added`, { position: 'top-center' });
                setSeoFooter((prevState) => [...prevState, response?.data]);
            },
        };

        postApiCall(CREATE_SEO_FOOTER, payload, responseHandler);
    };

    const updateSeoFooter = (id, data) => {
        const payload = {
            ...data,
        };

        const responseHandler = {
            onResponseSuccess(response) {
              toast.success(`Footer Updated`, {
                position: 'top-center'
              })
              setSeoFooter(prevState => 
                prevState.map(footer => 
                   {
                    if (footer?._id === id && !data?.isDeleted) {
                        return response?.data;
                    }else if(footer?._id !== id && !footer?.isDeleted){
                        return footer;
                    }
                   }
                )
            );
            },
            onResponseFailed() {
            },
            onResponseError() {
            }
          }

        putApiCall(UPDATE_SEO_FOOTER(id), payload, responseHandler)
    };

    const handleUpsertTags = (id, data) => {
        updateSeoFooter(id, { tags: data });
    };

    useEffect(() => {
        if (sourceId) {
            getSeoFooter();
        }
    }, [sourceId]);

    return {
        seoFooter,
        addSeoFooter,
        updateSeoFooter,
        editingIndex,
        editingField,  // Expose editingField for tracking field-specific edits
        editedFields,
        setEditedFields,
        handleEditClick,
        handleFieldUpdate,
        handleDeleteClick,
        handleUpsertTags,
        fieldTitle
    };
}
