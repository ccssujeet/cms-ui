import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { postApiCall } from 'src/services/http/HttpClient'
import { getFullImageUrl } from 'src/utils'
import { CKEditor } from '@ckeditor/ckeditor5-react'
import { Editor as ClassicEditor } from 'ckeditor5-custom-build/build/ckeditor'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import Compressor from 'compressorjs'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { useRef, useState } from 'react'
import PinStoryModal from 'src/components/templateManager/modals/pinStory/modal'
import { STORY_ACTION } from 'src/components/writingStory/utils'

export default function CustomCKEditor(props) {
  // ** States
  const [mediaModalType, setMediaModalType] = useState(null)
  const [pickedMedia, setPickedMedia] = useState(null)
  const [pinStoryModal, setPinStoryModal] = useState(false)
  const [filteredStories] = useState([])

  // ** Ref
  const editorRef = useRef(null);

  // ** Custom Hooks
  const commonFieldsTranslation = useTranslation(MODULE.commonEntities)

  // ** Props
  const {
    name,
    value,
    placeholder = commonFieldsTranslation?.bodyCopy,
    onChange = () => { },
    onBlur = () => { },
    height = '70vh',
    editorConfig = {},
    categorySlug = '',
    key = ''
  } = props

  const isSponsoredCategory = categorySlug == 'initiatives' || categorySlug == 'sponsored-content';

  // ** Methods
  function uploadAdapter(loader) {
    return {
      upload: () => {
        return new Promise((resolve, reject) => {
          loader.file.then(file => {
            new Compressor(file, {
              quality: 1,
              success(result) {
                const fileObj = new File([result], result?.name, { type: 'image/webp' })

                const formDataRequestBody = new FormData()
                formDataRequestBody.append('file', fileObj)
                formDataRequestBody.append('hidden', true)

                const responseHandler = {
                  onResponseSuccess(response) {
                    resolve({
                      default: getFullImageUrl(response?.data?.filePath, true)
                    })
                  },
                  onResponseFailed(err) {
                    reject(err)
                  },
                  onResponseError() {
                    reject('error')
                  }
                }

                postApiCall(`${getRuntimeEnv('NEXT_PUBLIC_IMAGEURL')}file/uploadImage`, formDataRequestBody, responseHandler)
              },
              error(err) {
                reject(err)
              }
            })
          })
        })
      }
    }
  }

  function uploadPlugin(editor) {
    editor.plugins.get('FileRepository').createUploadAdapter = loader => {
      return uploadAdapter(loader)
    }
  }

  // Plugin to make Backspace work like Delete
  function backspaceAsDeletePlugin(editor) {
    editor.keystrokes.set('Backspace', (keyEvt, cancel) => {
      cancel();
      editor.execute('delete', { direction: 'forward' });
    });
  }

  const handleVideoBankButtonClick = (_) => {
    setPickedMedia(null)
    setMediaModalType(MediaModalModeType.VIDEO);
  };

  const handleImageBankButtonClick = (_) => {
    setPickedMedia(null)
    setMediaModalType(MediaModalModeType.IMAGE);
  };

  const handleFileBankButtonClick = (_) => {
    setPickedMedia(null)
    setMediaModalType(MediaModalModeType.FILE);
  };

  const handleMediaModalClose = () => {
    setMediaModalType(false)
    setPickedMedia(null)
  }

  const handleImageUpload = () => {
    setMediaModalType(false);
    
    if (pickedMedia?.image) {
      const image = pickedMedia.image;
      const imageUrl = getFullImageUrl(image.filePath, true);
  
      const editor = editorRef.current;
      if (editor) {
        editor.model.change((writer) => {
          const imageElement = writer.createElement('imageBlock', {
            src: imageUrl,
            alt: 'Uploaded image',
          });
          const selection = editor.model.document.selection;
          editor.model.insertContent(imageElement, selection);
          writer.setSelection(imageElement, 'on');
        });
      } else {
        console.warn('Editor instance not found.');
      }
    } else {
      console.warn("No image found in pickedMedia.");
    }
  };
  

  const handlePinStoryUpload = (selectedStories) => {
    if (selectedStories) {
      const story = selectedStories[0];
      const imageUrl = getFullImageUrl(story?.images?.versions?.['16_9'].filePath, true);
      const storyTitle = story?.mid_heading || 'Untitled Story';
      const storyLink = story?.completeSlug || '#';

      const imageHtml = '<div class="raw-html-embed"><div id="pin-story" style="display: flex; align-items: center; justify-content: flex-start;flex-direction:row; background-color: #f0f0f0; padding: 8px; border: 1px solid #ccc; border-radius: 8px; margin: 8px 0;"><a data-sveltekit-reload href="/' + storyLink + '" style="display: flex; align-items: center;"><img src="' + imageUrl + '" alt="' + storyTitle + '" style="width: 150px; height: auto; border-radius: 4px;margin-right: 16px;"><span style="font-size: 1.2rem; color: #333; margin: 0;">' + storyTitle + '</span></a></div></div>';

      const editor = editorRef.current;
      if (editor) {
        const currentHtml = editor.getData();
        const updatedHtml = currentHtml + imageHtml;

        editor.setData(updatedHtml);
        setPinStoryModal(false);
      } else {
        console.warn('Editor instance not found.');
      }
    } else {
      setPinStoryModal(false);
    }
  };

  const handleFileUpload = () => {
    const file = pickedMedia?.file;
    if (!file || !file.filePath) {
      console.warn("Invalid file or missing filePath.");

      return;
    }
    const fileUrl = getFullImageUrl(file.filePath, true);
    let fileType = file.type.replace('application/', '');
    const queryParam = `/pdf-stories?url=${fileUrl}&type=${fileType}`;

    const fileTitle = file.title || `Untitled ${fileType}`;

    if (fileType === 'msword') {
      fileType = fileType.replace('msword', 'doc');
    }

    if (!fileUrl) {
      console.warn(`Invalid ${fileType} URL.`);

      return;
    }

    const pdfEmbedHtml = `<div class="raw-html-embed"><div style="display: flex; align-items: center; background-color: #E5E5E5; padding: 10px; border-radius: 8px; border: 1px solid #ccc;margin-bottom:10px!important"><div style="background-color: #D9534F; color: white; padding: 5px 10px; border-radius: 5px; font-weight: bold; margin-right: 10px;text-transform:uppercase">${fileType}</div><span style="font-family: serif; font-size: 16px; flex-grow: 1;text-transform:capitalize">${fileTitle}</span><a href="${queryParam}" target="_blank" style="margin-left: auto; padding: 5px 10px; border: 1px solid black; background: none; border-radius: 5px; cursor: pointer;">Preview</a></div></div>`;

    const editor = editorRef.current;
    if (editor) {
      const currentHtml = editor.getData();
      const updatedHtml = currentHtml + pdfEmbedHtml;

      editor.setData(updatedHtml);
      setMediaModalType(false);
    } else {
      console.warn("Editor instance not found.");
    }
  };





  const openStoryModal = (_) => {
    setPinStoryModal(true)
  };

  return (
    <>
      <CKEditor
        key={key}
        name={name}
        editor={ClassicEditor}
        data={value}
        onChange={(_, editor) => {
          const htmlText = editor.getData()
          onChange(htmlText)
        }}
        config={{
          disableNativeSpellChecker: true,
          htmlSupport: {
            allow: [],
          },
          forcePasteAsPlainText: true, // Forces pasting plain text
          placeholder: placeholder,
          plugins: [...ClassicEditor.builtinPlugins],
          extraPlugins: [uploadPlugin, backspaceAsDeletePlugin], // Add custom plugin here
          removePlugins: ["PasteFromWord", "PasteFromOffice"],
          toolbar: editorConfig?.toolbar ?? {
            items: [
              'pinStory',
              'imageBank',
              'fileBank',
              
              // 'videoBank',
              '|',
              'findAndReplace',
              'specialCharacters',
              '|',
              'heading',
              '|',
              'bold',
              'italic',
              'strikethrough',
              'fontColor',
              'subscript',
              'superscript',
              '|',
              'link',
              'blockQuote',
              '|',
              'imageUpload',
              'mediaEmbed',
              'htmlEmbed',
              '|',
              'bulletedList',
              'numberedList',
              'todoList',
              'outdent',
              'indent',
              '|',
              'insertTable',
              '|',
              'sourceEditing',
              '|',
              'undo',
              'redo',
              '|',
              'imageStyle:inline',
              'imageStyle:alignLeft',
              'imageStyle:alignRight',
              'imageStyle:alignCenter',
              'imageStyle:alignBlockLeft',
              'imageStyle:alignBlockRight',
              'imageStyle:block',
              'imageStyle:side',
              'imageStyle:wrapText',
              'imageStyle:breakText'
            ],
            imageBankPluginConfig: {
              imageBankButtonAction: handleImageBankButtonClick,
            },
            videoBankPluginConfig: {
              videoBankButtonAction: handleVideoBankButtonClick,
            },
            pinStoryPluginConfig: {
              pinStoryButtonAction: openStoryModal,
            },
            fileBankPluginConfig: {
              fileBankButtonAction: handleFileBankButtonClick,
            },
            shouldNotGroupWhenFull: true
          },
          heading: editorConfig?.heading ?? {
            options: [
              { model: 'paragraph', title: 'Paragraph <p>', class: 'ck-heading_paragraph' },
              { model: 'heading2', view: 'h2', title: 'Heading 2 <h2>', class: 'ck-heading_heading2' },
              { model: 'heading3', view: 'h3', title: 'Heading 3 <h3>', class: 'ck-heading_heading3' },
              { model: 'heading4', view: 'h4', title: 'Heading 4 <h4>', class: 'ck-heading_heading4' },
              { model: 'heading5', view: 'h5', title: 'Heading 5 <h5>', class: 'ck-heading_heading5' },
              { model: 'heading6', view: 'h6', title: 'Heading 6 <h6>', class: 'ck-heading_heading6' }
            ]
          },
          link: {
            decorators: {
              openInNewTab: {
                mode: 'manual',
                label: 'Open in a new tab',
                defaultValue: true,
                attributes: {
                  target: '_blank'
                }
              },
              addNofollow: {
                mode: 'manual',
                label: `Add nofollow${isSponsoredCategory ? ' and sponsored' : ''} rel`,
                defaultValue: isSponsoredCategory ? true : false,
                attributes: { rel: `nofollow${isSponsoredCategory ? ',sponsored' : ''}` }
              },
              addDofollow: {
                mode: 'manual',
                defaultValue: isSponsoredCategory ? false: true,
                label: 'Add dofollow rel',
                attributes: {
                  rel: 'dofollow'
                }
              }
            }
          },
          removePlugins: ['Title'],
        }}
        onReady={editor => {
          editorRef.current = editor;
          editor.editing.view.change(writer => {
            writer.setStyle('height', height, editor.editing.view.document.getRoot())
          })
        }}

        onBlur={(_, editor) => {
          const htmlText = editor.getData()
          onBlur(htmlText)
        }}
        onFocus={() => { }}
      />
      <MediaModal
        mode={mediaModalType}
        handleClose={handleMediaModalClose}
        handleUpload={handleImageUpload}
        pickedMedia={pickedMedia}
        setPickedMedia={setPickedMedia}
      />


      <PinStoryModal
        open={pinStoryModal}
        handlePinStoryModalClose={() => {
          setPinStoryModal(false)
        }}
        handlePinStoriesModalUpload={handlePinStoryUpload}
        filteredStories={filteredStories}
        storyType={'ALL'}
        maxSelectableRows={1}
        action={STORY_ACTION.LIVE_STORIES.secoundaryValue}
      />

      { mediaModalType === MediaModalModeType.FILE && (
        <MediaModal
          mode={mediaModalType}
          handleClose={handleMediaModalClose}
          handleUpload={handleFileUpload}
          pickedMedia={pickedMedia}
          setPickedMedia={setPickedMedia}
        />
      )}
    </>
  )
}
