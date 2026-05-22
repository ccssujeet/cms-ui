import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { GET_OPERATION_LOG, ROLLBACK_TO_HISTORY } from "src/services/http/EndPoints";
import { getApiCall, postApiCall } from "src/services/http/HttpClient";




const useRollbackToHistory = (props) => {

    // *** State ***
    const router = useRouter();
    const { id, moduleName, loading, reloadModule } = props;
    const [historyLog, setHistoryLog] = useState([]);
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [hasMore, setHasMore] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [open, setOpen] = useState(false);

    const toggleDrawer = (newOpen) => () => {
        setOpen(newOpen);
    };

    // *** Functions ***

    const getHistoryLog = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                if (response?.status) {
                    const logs = response?.data
                    setHistoryLog((prevLogs) => [...prevLogs, ...logs?.data]);
                    setHasMore(logs.totalPages >= paginationModel.page);
                }
            },
            onResponseFailed() {

            },
            onResponseError() {

            }
        }

        getApiCall(GET_OPERATION_LOG({ moduleName, page: paginationModel.page, size: paginationModel.pageSize, id }), responseHandler)
    }


    const rollbackToHistory = (logId) => {
        const responseHandler = {
            onResponseSuccess(response) {
                if (response?.status) {
                    toast.success('RollBack Successfully', {
                        position: 'top-center'
                    })
                    reloadModule();
                } else {
                    console.log(response)
                }
            },
            onResponseFailed() {
                toast.error('Rollback to history failed', {
                    position: 'top-center'
                });
            },
            onResponseError() {
                toast.error('Rollback to history failed', {
                    position: 'top-center'
                });

            }
        }

        postApiCall(ROLLBACK_TO_HISTORY(moduleName, logId), {}, responseHandler)
    }


    const onViewDetail = (logId) => {
        router.push(`/operation-log/${moduleName}?logid=${logId}&id=${id}`)
    }

    const handleLoadMore = () => {
        if (!loadingMore && hasMore) {
            setPaginationModel((prev) => ({ ...prev, page: prev.page + 1 }));
        }
    };


    // *** Hooks ***
    useEffect(() => {
        if (open) {

            setHistoryLog([]);
            getHistoryLog();
        }
    }, [open, paginationModel])

    return {
        open,
        setOpen,
        toggleDrawer,
        onViewDetail,

        historyLog,
        getHistoryLog,
        rollbackToHistory,
        handleLoadMore,

        hasMore,
        setHasMore,
        loadingMore,
        setLoadingMore
    }
}

export default useRollbackToHistory