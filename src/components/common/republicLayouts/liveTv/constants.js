export const videoDescriptionStyle = {
  color: '#000',
  fontFamily: 'Noto Sans',
  fontSize: '20px',
  fontStyle: 'normal',
  fontWeight: 700,
  lineHeight: 'normal',
  letterSpacing: '-0.09px'
}

export const getLiveTvButtonStyle = isSelected => {
  return {
    width: '100%',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    display: 'flex',
    height: '36px',
    backgroundColor: isSelected ? 'red' : 'initial',
    color: isSelected ? 'white' : 'black',
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '4px',
    borderTop: '1px solid #FFF',
    borderRight: '3.5px solid #FFF',
    borderBottom: '3.5px solid #FFF',
    borderLeft: '1px solid #FFF',
    borderColor: '#DED3D3',
    fontSize: '12px',
    cursor: 'pointer'
  }
}

export const imageStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  justifyContent: 'center',
  alignItems: 'center',
  borderRadius: '8px'
}

// We currently have 4 main video streams - Republic TV, R.Bharat, R.Bangla, R.Kannada
export const MAIN_STREAMS_COUNT = 4
