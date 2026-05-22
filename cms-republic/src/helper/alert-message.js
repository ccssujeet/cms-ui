import Swal from 'sweetalert2'

function successMsgWithRedirect(message, router, redirectUrl = false) {
  Swal.fire({
    icon: 'success',
    title: 'Success!',
    text: message
  }).then(() => {
    router.push(redirectUrl) // Redirect to the specified page after the user clicks the "OK" button
  })
}

function handleDelete(item, deleteItem) {
  return new Promise((resolve, reject) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete ${item.name}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result.isConfirmed) {
        deleteItem(item)
          .then(() => {
            Swal.fire('Deleted!', 'Your item has been deleted.', 'success')
            resolve()
          })
          .catch(error => {
            Swal.fire('Error', 'An error occurred while deleting the item.', 'error')
            reject(error)
          })
      } else {
        Swal.fire('Cancelled', 'Your item is safe.', 'info')
        resolve()
      }
    })
  })
}

function handleImageDeleteAlert(item, deleteItemFunction, message) {
  return new Promise((resolve, reject) => {
    Swal.fire({
      title: 'Are you sure?',
      html: `You are about to delete ${item?.fileName ?? ''}. ${message ? `<br><br>${message}` : ''}`,
      imageUrl: `${item?.url}`,
      imageWidth: 400,
      imageHeight: 200,
      imageAlt: `${item?.name}`,
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result.isConfirmed) {
        deleteItemFunction(item)
          .then(() => {
            Swal.fire('Deleted!', 'Your item has been deleted.', 'success')
            resolve()
          })
          .catch(error => {
            Swal.fire('Error', 'An error occurred while deleting the item.', 'error')
            reject()
          })
      } else {
        resolve()
      }
    })
  })
}

function handleRecover(item, recoverItem) {
  return new Promise((resolve, reject) => {
    Swal.fire({
      title: 'Are you sure?',
      text: `You are about to restore ${item.name}.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, Restore it!',
      cancelButtonText: 'Cancel'
    }).then(result => {
      if (result.isConfirmed) {
        recoverItem(item)
          .then(() => {
            Swal.fire('Restored!', 'Your item has been restored.', 'success')
            resolve()
          })
          .catch(error => {
            Swal.fire('Error', 'An error occurred while restoring the item.', 'error')
            reject(error)
          })
      } else {
        Swal.fire('Cancelled', 'Your item is safe.', 'info')
        resolve()
      }
    })
  })
}

function errorMsg(error) {
  Swal.fire({
    icon: 'error',
    title: error.status,
    text: error.msg,
    footer: '<a href="">Please contact the backend team to solve this problem.</a>'
  })
}

function successMsg(message, router) {
  return new Promise(resolve => {
    Swal.fire({
      icon: 'success',
      title: 'Success!',
      text: message
    }).then(() => {
      resolve() // Resolve the promise after the user clicks the "OK" button
    })
  })
}

const getConfirmation = async () => {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: 'This action cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Yes',
    cancelButtonText: 'No'
  })

  return result.isConfirmed
}

export {
  handleImageDeleteAlert,
  successMsg,
  successMsgWithRedirect,
  errorMsg,
  handleDelete,
  handleRecover,
  getConfirmation
}
