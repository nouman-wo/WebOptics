export const sectionReveal = {
  hidden: ({ x = 0, y = 16 } = {}) => ({ opacity: 0, x, y }),
  visible: ({ delay = 0 } = {}) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 1.1, delay, ease: [.22, .65, .3, 1] },
  }),
}
