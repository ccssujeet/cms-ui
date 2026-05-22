import { useEffect, useState } from "react"
import { useStyles } from "src/components/writingStory/utils"
import { reorder } from "src/utils"

const { SAVE_MODE } = require("src/utils/Constants")

export const useSeoFooterTemplate = (props) => {
  const { seoFooterData , handleUpsertTags, id} = props

  const classes = useStyles()

  const [extraTagsModalVisibility, setExtraTagsModalVisibility] = useState(false)
  const [mode, setMode] = useState(undefined)
  const [selectedExtraTag, setSelectedExtraTag] = useState(null)
  const [extraTags, setExtraTags] = useState([])


  const onExtraTagsModalOpen = () => {
    setExtraTagsModalVisibility(true)
    setMode(SAVE_MODE.CREATE)
  }

  const onExtraTagsModalClose = () => {
    setExtraTagsModalVisibility(false)
    setMode(undefined)
    setSelectedExtraTag(null)
  }

  const onExtraTagEdit = editExtraTagIndex => {
    setMode(SAVE_MODE.UPDATE)
    setSelectedExtraTag({ ...extraTags?.find((_, index) => index === editExtraTagIndex) })
    setExtraTagsModalVisibility(true)
  }

  const onExtraTagDelete = removeIndex => {
    setExtraTags(prevValue => prevValue.filter((_, index) => index !== removeIndex))
    handleUpsertTags(id, extraTags)
  }

  const onExtraTagsDragEnd = ({ destination, source }) => {
    if (!destination) return

    const updatedList = reorder(extraTags, source.index, destination.index)

    setExtraTags(updatedList)
    handleUpsertTags(id, updatedList)

  }

  useEffect(() => {
    if (seoFooterData) {
      setExtraTags(seoFooterData)
    }

    return () => {
      setExtraTags([])
      setExtraTagsModalVisibility(false)
      setMode(undefined)
      setSelectedExtraTag(null)
    }
  }, [seoFooterData])

  return {
    onExtraTagsModalOpen,
    onExtraTagsModalClose,
    onExtraTagEdit,
    onExtraTagDelete,
    onExtraTagsDragEnd,

    extraTagsModalVisibility,
    mode,
    selectedExtraTag,
    extraTags,
    setExtraTags,

    classes
  }

}
