import { useEffect, useState } from 'react'
import { GET_COMMENTS, UPDATE_COMMENTS } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'

const useCommentModal = props => {
  // ** Props
  const { mode, storyDetails, handleClose } = props

  // ** States
  const [loading, setLoading] = useState()
  const [commentResponse, setCommentResponse] = useState()
  const [hierarchicalData, setHierarchicalData] = useState([])
  const [selectedComment, setSelectedComment] = useState()

  // ** Methods
  const commentModalCloseHandler = () => {
    setCommentResponse(undefined)
    setHierarchicalData([])
    handleClose()
  }

  const generateHierarchicalComments = commentResponse => {
    if (!commentResponse) {
      return
    }
    setHierarchicalData([])
    const modifiedCommment = commentResponse?.map(eachComment => ({ ...eachComment, children: [] }))

    const attachChild = (parent, child) => {
      parent.children.push(child)
    }

    modifiedCommment?.forEach(comment => {
      if (!comment?.grandParent) {
        setHierarchicalData(prevData => [...prevData, comment])
      } else {
        const parent = modifiedCommment?.find(parentComment => parentComment?._id === comment?.grandParent)
        if (parent) {
          attachChild(parent, comment)
        }
      }
    })
  }

  const performCommentUpdate = (commentId, extraParams, requestBody = {}) => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        getComments()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(UPDATE_COMMENTS(commentId, extraParams), requestBody, responseHandler)
  }

  const swtichToggleHandler = commentId => {
    performCommentUpdate(commentId, 'change-status')
  }

  const performSaveComment = comment => {
    setSelectedComment(undefined)
    performCommentUpdate(comment._id, '', {
      comment: comment?.comment
    })
  }

  const toggleUserStatus = comment => {
    performCommentUpdate(comment._id, 'change-user-status')
  }

  const onEditHandler = selectedComment => {
    // TODO will implement this functionality later

    setSelectedComment(selectedComment)
  }

  const onUpdateHandler = editedComment => {
    setSelectedComment(prevValue => ({ ...prevValue, comment: editedComment }))
  }

  const getComments = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setCommentResponse(response?.data)
        generateHierarchicalComments(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(GET_COMMENTS(storyDetails?._id), responseHandler)
  }

  useEffect(() => {
    if (mode !== undefined && storyDetails) {
      getComments()
    }
  }, [mode])

  return {
    loading,

    hierarchicalData,

    commentModalCloseHandler,
    swtichToggleHandler,

    performSaveComment,
    onUpdateHandler,
    onEditHandler,
    toggleUserStatus,

    selectedComment
  }
}

export default useCommentModal
