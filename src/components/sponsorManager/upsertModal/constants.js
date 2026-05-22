import { isNonEmptyArray } from "src/utils"

export const formFields = {
    title: {
        name: 'title',
        rules: {
            required: 'Title is required'
        }
    },
    status: {
        name: 'sponsoredStatus',
        rules: {
            required: false
        }
    },
    sponsors: {
        name: 'sponsors',
        rules: sponsors => {
            return {
                required: isNonEmptyArray(sponsors) ? false : 'Sponsors are required'
            }
        },
        field: {
            sponsoredName: {
                name: 'sponsoredName',
                rules: {
                    required: 'Name is required'
                }
            },
            link: {
                name: 'link',
                rules: {
                    required: 'Link is required'
                }
            },
            filepath: {
                name: 'filepath',
                rules: {
                    required: 'Sponsor logo is required'
                }
            },
            status: {
                name: 'status',
                rules: {
                    required: false
                }
            }
        }
    },
}