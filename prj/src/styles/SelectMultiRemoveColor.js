const multiRemoveStyle = {
  multiValueRemove: (styles) => ({
    ...styles,
    ':hover': {
      backgroundColor: 'var(--mediumgrey)',
      color: 'white',
    },
  }),
};

const selectTheme = (theme) => ({
    ...theme,
    colors: {
      ...theme.colors,
      primary: 'var(--royalblue)',
      primary75: 'var(--mediumgrey)',
      primary50: 'var(--lightgrey)',
      primary25: 'var(--lightgrey)',
      neutral40: 'var(--darkgrey)',
      neutral20: 'var(--mediumgrey)',
      danger: 'var(--orange)',
      dangerLight: 'var(--mediumgrey)'
    },
  })

export {multiRemoveStyle, selectTheme};