export const playlistformFields = {
  categories: {
    visibility: false,
    config: {
      categoryL1: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL2: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL3: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL4: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL5: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL6: {
        required: false,
        disabled: false,
        visibility: false
      }
    }
  },
  playlist_name: {
    name: 'name',
    display: 'Playlist Name',
    rules: { required: 'Playlist Name is required' }
  },
  isActive: {
    name: 'isActive',
    display: 'Status',
    rules: { required: 'status is required' }
  },
  slug: {
    name: 'slug',
    display: 'Slug',
    rules: {
      required: 'Slug is required',
      pattern: {
        value: /^[^/]*$/,
        message: `'/' not allowed`
      }
    }
  },
  image: {
    name: 'image',
    display: 'Image',
    rules: { required: 'Thumbnail Image is required' }
  },
  imageTitle: {
    name: 'title'
  },
  imageAlt: {
    name: 'alt'
  },
  imageCaption: {
    name: 'caption'
  },
  imageSource: {
    name: 'source'
  },
  imageFilePath: {
    name: 'filePath'
  },
  imageFileName: {
    name: 'fileName'
  },
  pinStories: {
    name: 'pinStories',
    display: 'Story List',
    rules: { required: 'Story List is required' }
  },
  recommended_story: {
    name: 'recommended_story',
    display: 'Recomended Story'
  },
  maxStories: {
    display: 'Max Stories',
    name: 'maxStories',
    rules: { required: false }
  },
  meta_title: {
    name: 'meta_title',
    display: 'Meta Title',
    rules: { required: 'Meta Title is required' }
  },
  meta_desc: {
    name: 'meta_desc',
    display: 'Meta Description',
    rules: { required: 'Meta Description is required' }
  },
  meta_key: {
    name: 'meta_key',
    display: 'Meta Keyword',
    rules: { required: 'Meta Keyword is required' }
  }
}
