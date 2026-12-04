const smoothEase = [.22, 1, .36, 1]

export const sectionReveal = {
  hidden: ({ x = 0, y = 16 } = {}) => ({ opacity: 0, x, y }),
  visible: ({ delay = 0 } = {}) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 1.1, delay, ease: [.22, .65, .3, 1] },
  }),
}

export const headerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: .11, delayChildren: .04 },
  },
}

export const eyebrowReveal = {
  hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: .65, ease: smoothEase },
  },
}

export const headingReveal = {
  hidden: { opacity: 0, y: 26, scale: .98, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: .8, ease: smoothEase },
  },
}

export const subheadingReveal = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: .72, ease: smoothEase },
  },
}
