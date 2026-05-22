export const formFields = {
  categories: {
    config: {
      categoryL1: {
        required: true,
        visibility: true
      },
      categoryL2: {
        required: false,
        visibility: false
      },
      categoryL3: {
        required: false,
        visibility: false
      },
      categoryL4: {
        required: false,
        visibility: false
      },
      categoryL5: {
        required: false,
        visibility: false
      },
      categoryL6: {
        required: false,
        visibility: false
      }
    }
  },

  name: {
    name: 'name',
    display: 'Sticker Name',
    rules: { required: 'Sticker name is required' }
  },

  style: {
    name: 'sticker',
    display: 'Sticker Style',
    rules: { required: 'Please select style, it is required' },
    options: {
      STYLE_1: {
        value: 'STYLE_1',
        display: 'Style 1',
        style: {
          fontWeight: 'bold',
          color: '#FFF',
          backgroundColor: '#D10014'
        },
        request: {
          name: 'Style 1',
          backgroundColor: '#D10014',
          bold: true,
          italic: false,
          fontColor: '#FFF'
        }
      },
      STYLE_2: {
        value: 'STYLE_2',
        display: 'Style 2',
        style: {
          fontWeight: 'bold',
          color: '#D0F1FB',
          backgroundColor: '#D10014'
        },
        request: { name: 'Style 2', backgroundColor: '#D10014', bold: true, italic: false, fontColor: '#D0F1FB' }
      },
      STYLE_3: {
        value: 'STYLE_3',
        display: 'Style 3',
        style: {
          fontWeight: 'bold',
          fontStyle: 'italic',
          color: '#FFD700',
          backgroundColor: '#DC0091'
        },
        request: { name: 'Style 3', backgroundColor: '#DC0091', bold: true, italic: true, fontColor: '#FFD700' }
      },
      STYLE_4: {
        value: 'STYLE_4',
        display: 'Style 4',
        style: {
          fontWeight: 'bold',
          color: '#000',
          backgroundColor: '#FFD700'
        },
        request: { name: 'Style 4', backgroundColor: '#FFD700', bold: true, italic: false, fontColor: '#000' }
      },
      STYLE_5: {
        value: 'STYLE_5',
        display: 'Style 5',
        style: {
          fontWeight: 'bold',
          fontStyle: 'italic',
          color: '#FFD700',
          backgroundColor: '#FF3146'
        },
        request: { name: 'Style 5', backgroundColor: '#FF3146', bold: true, italic: true, fontColor: '#FFD700' }
      },
      STYLE_6: {
        value: 'STYLE_6',
        display: 'Style 6',
        style: {
          fontWeight: 'bold',
          color: '#FFF',
          backgroundColor: '#1CB7CD'
        },
        request: {
          name: 'Style 6',
          backgroundColor: '#1CB7CD',
          bold: true,
          italic: false,
          fontColor: '#FFF'
        }
      },
      STYLE_7: {
        value: 'STYLE_7',
        display: 'Style 7',
        style: {
          fontWeight: 'bold',
          color: '#FFF',
          backgroundColor: '#3EC163'
        },
        request: { name: 'Style 7', backgroundColor: '#3EC163', bold: true, italic: false, fontColor: '#FFF' }
      },
      STYLE_8: {
        value: 'STYLE_8',
        display: 'Style 8',
        style: {
          fontWeight: 'bold',
          color: '#FFF',
          backgroundColor: '#FF6861'
        },
        request: { name: 'Style 8', backgroundColor: '#FF6861', bold: true, italic: false, fontColor: '#FFF' }
      }
    }
  },
  
  published: {
    name: 'published',
    display: 'Visibility',
    defaultValue: true,
    rules: { required: false }
  }
}
