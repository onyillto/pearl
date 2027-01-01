// v-reveal: fades an item up the first time it scrolls into view. Items already on screen are left alone.
let observer

export const reveal = {
  mounted(el) {
    if (el.getBoundingClientRect().top < window.innerHeight) return
    observer ??= new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          target.classList.add('is-seen')
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    el.classList.add('reveal')
    observer.observe(el)
  },
  beforeUnmount: (el) => observer?.unobserve(el),
}
