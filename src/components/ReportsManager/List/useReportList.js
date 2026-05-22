import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useRef, useState } from 'react';
import { GET_EXCEL_REPORT, GET_REPORT } from 'src/services/http/EndPoints';
import { postApiCall } from 'src/services/http/HttpClient';
import { store } from 'src/store';
import { MODULE } from 'src/translations/constants';
import { useTranslation } from 'src/translations/useTranslate';
import { v4 as uuid } from 'uuid';

const useReportListing = () => {
    const [reportResponse, setReportResponse] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedUserId, setSelectedUserId] = useState();
    const [selectedCategoryId, setSelectedCategoryId] = useState();
    const [quickRange, setQuickRange] = useState('');
    const [endDateRange, setEndDateRange] = useState(new Date());
    const [initialApiCall, setInitialApiCall] = useState(false);

    const [startDateRange, setStartDateRange] = useState(() => {
        const d = new Date();
        d.setDate(d.getDate() - 2);

        return d;
    });

    const firstRender = useRef(true);

    const reportPageTranslation = useTranslation(MODULE.report)[MODULE.articlesReport];

    const handleQuickRangeChange = (e) => {
        const selected = e.target.value;
        setQuickRange(selected);
        setStartDateRange(null)
        setEndDateRange(null)
    };

    const handleOnChangeRange = ([start, end]) => {
        setInitialApiCall(true);
        setStartDateRange(start);
        setEndDateRange(end);
    };

    const exportToExcel = () => {
        setLoading(true)
        const BASE_URL = getRuntimeEnv('NEXT_PUBLIC_API_BASE_URL');
        const auth = store?.getState()?.auth
        const accessToken = localStorage?.getItem('accessToken') || auth?.authToken

        fetch(`${BASE_URL}${GET_EXCEL_REPORT()}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                startDate: startDateRange,
                endDate: endDateRange,
                categoryIds: selectedCategoryId?.l1,
                authorIds: selectedUserId,
                hours: quickRange
            },)
        })
            .then((response) => {
                console.log(response);

                if (!response.ok) throw new Error('Network response was not ok');

                return response.blob();
            })
            .then((blob) => {
                const url = window.URL.createObjectURL(blob);
                let filename = '';
                if (quickRange) {
                    filename = `articles-report-${quickRange}-hours.xlsx`;
                } else {
                    filename = `articles-report-${startDateRange.toISOString().split('T')[0]}-${endDateRange.toISOString().split('T')[0]}.xlsx`;
                }

                const a = document.createElement('a');
                a.href = url;
                a.download = filename || 'story-report.xlsx';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err)
                setLoading(false);
            });
    };

    const fetchReportData = () => {
        setLoading(true);
        setInitialApiCall(true);
        postApiCall(
            GET_REPORT(),
            {
                startDate: startDateRange,
                endDate: endDateRange,
                categoryIds: selectedCategoryId?.l1,
                authorIds: selectedUserId,
                hours: quickRange
            },
            {
                onResponseSuccess(res) {
                    const columns = [
                        'regular_count', 'live-blog_count', 'video_count', 'gallery_count',
                        'agency_count', 'opinion_count', 'deep-focus_count', 'short_count',
                        'show_count', 'debate_count', 'web-stories_count', 'visual-stories_count',
                    ];

                    const totalRow = columns.reduce((acc, key) => {
                        acc[key] = res?.data.reduce((sum, r) => sum + (r[key] || 0), 0);

                        return acc;
                    }, { category_name: 'Total', id: uuid() });

                    setReportResponse([...res?.data, totalRow]);
                    setLoading(false);
                },
                onResponseFailed: () => setLoading(false),
                onResponseError: () => setLoading(false),
            }
        );
    };

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;

            return;
        }

        if (initialApiCall) {
            fetchReportData();
        }
    }, [firstRender]);

    return {
        reportPageTranslation,
        reportResponse,
        loading,

        selectedUserId,
        setSelectedUserId,
        selectedCategoryId,
        setSelectedCategoryId,
        setQuickRange,
        exportToExcel,

        quickRange,
        startDateRange,
        endDateRange,

        initialApiCall,

        handleOnChangeRange,
        searchDateFilterHandler: fetchReportData,

        handleQuickRangeChange,
    };
};

export default useReportListing;
