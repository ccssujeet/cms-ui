import { SAVE_MODE, USER_ROLE } from 'src/utils/Constants'

const allowedUsers = [USER_ROLE.SUPER.key, USER_ROLE.ADMIN.key, USER_ROLE.SEO.key, USER_ROLE.EDITOR.key]

export const getFormFields = (mode = SAVE_MODE.UPDATE, userRole) => {
  return {
    metaTitle: {
      visibility: allowedUsers.includes(userRole),
      display: 'Meta Title',
      name: 'metaTitle',
      requestKey: 'meta_title',
      rules: { required: 'Meta title is required' }
    },
    metaKeywords: {
      visibility: allowedUsers.includes(userRole),
      display: 'Meta Keywords',
      name: 'metaKeywords',
      requestKey: 'meta_keywords',
      rules: { required: 'Meta keywords is required' }
    },
    metaDescription: {
      visibility: allowedUsers.includes(userRole),
      display: 'Meta Description',
      name: 'metaDescription',
      requestKey: 'meta_description',
      rules: { required: 'Meta description is required' }
    }
  }
}
