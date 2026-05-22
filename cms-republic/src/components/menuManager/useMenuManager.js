import { useEffect, useState } from "react"
import { swap } from "react-grid-dnd"
import toast from "react-hot-toast"
import { GET_MENUS, UPDATE_MENU_ORDER } from "src/services/http/EndPoints"
import { getApiCall, putApiCall } from "src/services/http/HttpClient"
import { MODULE } from "src/translations/constants"
import { useTranslation } from "src/translations/useTranslate"

const useMenuManager = () => {

    const menuManagerTranslation = useTranslation(MODULE.menuManager)
    const [levelOneMenus, setLevelOneMenus] = useState([])
    const [selectedMenu, setSelectedMenu] = useState()
    const [saveMode, setSaveMode] = useState()
    const [refreshMenuList, setRefreshMenuList] = useState(false)

    // ** Methods
    const dragAndDropHandler = (_, sourceIndex, targetIndex) => {
        if ((sourceIndex && targetIndex) !== undefined) {
            const result = swap(levelOneMenus, sourceIndex, targetIndex)
            setLevelOneMenus([...result])
        }
    }

    const updateMenuOrder = () => {
        const responseHandler = {
            onResponseSuccess(_) {
                toast.success('Menus have been rearranged succesfully')
            },
            onResponseFailed() {
                getLevelOneMenusAndUpdateState()
            },
            onResponseError() {
                getLevelOneMenusAndUpdateState()
            },
        }

        putApiCall(UPDATE_MENU_ORDER, { "orders": levelOneMenus }, responseHandler)
    }

    const getLevelOneMenusAndUpdateState = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setLevelOneMenus(response?.data?.menus || [])
            },
            onResponseFailed() { },
            onResponseError() { },
        }

        getApiCall(GET_MENUS, responseHandler)
    }


    useEffect(() => {
        getLevelOneMenusAndUpdateState()
    }, [refreshMenuList])

    return {
        levelOneMenus,

        menuManagerTranslation,

        dragAndDropHandler,

        updateMenuOrder,

        selectedMenu,
        setSelectedMenu,

        saveMode,
        setSaveMode,
        setRefreshMenuList
    }
}

export default useMenuManager