<!-- Homepage showcase. On wide screens one panel is open at a time and the rest are slim
     slices; on smaller screens the panels are a row of cards to swipe. -->
<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { formatPrice, intents, listingPath, specs } from '@/lib/listings'
import AppIcon from './AppIcon.vue'
import ListingImage from './ListingImage.vue'
import StatusLabel from './StatusLabel.vue'

const props = defineProps({ listings: { type: Array, required: true } })

const active = ref(0)
const paused = ref(false)
const seen = ref(false) // starts the entrance
const inView = ref(false) // the slideshow waits while off screen
const section = ref(null)
const slice = computed(() => (props.listings.length > 5 ? '5rem' : props.listings.length > 3 ? '6.5rem' : '9rem'))
const next = () => (active.value = (active.value + 1) % props.listings.length)
const hover = (event, index) => event.pointerType === 'mouse' && (active.value = index)

// The button goes away when its panel opens, so focus moves to the panel's link.
async function show(event, index) {
  const panel = event.currentTarget.closest('article')
  active.value = index
  await nextTick()
  panel.querySelector('a').focus({ preventScroll: true })
}

let observer
onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      inView.value = entry.isIntersecting
      if (entry.isIntersecting) seen.value = true
    },
    { threshold: 0.15 },
  )
  observer.observe(section.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section ref="section" class="overflow-hidden pt-20 md:pt-28" aria-labelledby="featured-heading">
    <div class="shell rise flex flex-wrap items-end justify-between gap-x-8 gap-y-4" :class="{ 'is-seen': seen }">
      <div>
        <h2 id="featured-heading" class="text-5xl leading-none md:text-7xl">Featured properties</h2>
        <p class="mt-4 text-lg text-muted">Homes and shortlets you can ask about today.</p>
      </div>
      <div class="flex items-center gap-4">
        <button
          v-if="listings.length > 1"
          type="button"
          class="hidden size-12 cursor-pointer items-center justify-center rounded-full border border-gold text-accent transition-colors hover:bg-gold hover:text-ink motion-reduce:!hidden lg:flex"
          :aria-label="paused ? 'Play slideshow' : 'Pause slideshow'"
          @click="paused = !paused"
        >
          <AppIcon :name="paused ? 'play' : 'pause'" class="size-5" />
        </button>
        <RouterLink to="/properties" class="text-link">View All Properties</RouterLink>
      </div>
    </div>

    <ul
      class="shell group/row mt-10 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto pb-4 [scrollbar-width:none] md:mt-14 md:scroll-px-8 lg:h-[37rem] lg:overflow-visible"
      :style="{ '--slice': slice }"
    >
      <li
        v-for="(listing, index) in listings"
        :key="listing.reference"
        class="rise h-[31rem] w-[84%] shrink-0 snap-start sm:w-[26rem] lg:h-full lg:w-auto lg:min-w-0 lg:basis-(--slice) lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:motion-reduce:transition-none"
        :class="[index === active ? 'lg:grow' : 'lg:grow-0', { 'is-seen': seen }]"
        :style="{ '--rise-delay': `${150 + index * 110}ms` }"
        @pointerenter="hover($event, index)"
      >
        <article class="theme-dark group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.75rem] border transition-colors duration-700" :class="index === active ? 'border-gold/70' : 'border-gold/70 lg:border-white/10'">
          <ListingImage
            :image="listing.images?.[0]"
            sizes="(min-width: 1024px) 60vw, 84vw"
            class="absolute inset-0 -z-20 size-full transition-transform ease-out motion-reduce:transition-none"
            :class="index === active ? 'duration-[7000ms] lg:scale-112' : 'duration-1000'"
          />
          <div class="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/65 via-45% to-transparent to-80%" />
          <div class="absolute inset-0 -z-10 hidden bg-ink/45 transition-opacity duration-700 lg:block" :class="{ 'opacity-0': index === active }" />

          <!-- Slim slice: its place name, and a button over the whole panel. -->
          <template v-if="index !== active">
            <span class="absolute inset-x-0 bottom-7 hidden justify-center lg:flex" aria-hidden="true">
              <span class="rotate-180 font-display text-2xl whitespace-nowrap text-white [writing-mode:vertical-rl]">{{ listing.neighbourhood }}, {{ listing.city }}</span>
            </span>
            <button type="button" class="absolute inset-0 z-10 hidden cursor-pointer rounded-[1.75rem] focus-visible:-outline-offset-4 lg:block" :aria-label="`Show ${listing.title}`" @click="show($event, index)" />
          </template>

          <!-- Details keep a fixed width, so the text does not reflow while the panel opens. This
               box must stay unpositioned, or the link below would only cover the box. -->
          <div
            class="w-full shrink-0 p-6 lg:w-[26rem] lg:p-7"
            :class="index === active ? 'details-open' : 'lg:invisible'"
          >
            <div class="flex items-center gap-3 text-sm">
              <StatusLabel :status="listing.status" class="!rounded-full" />
              <span>{{ listing.type }}, {{ intents[listing.intent].toLowerCase() }}</span>
            </div>
            <h3 class="mt-4 text-4xl leading-[1.05]">{{ listing.title }}</h3>
            <p class="mt-2 flex items-center gap-2 text-white/90">
              <AppIcon name="location" class="size-4 shrink-0 text-gold" />{{ listing.neighbourhood }}, {{ listing.city }}
            </p>
            <p class="mt-4 text-sm text-white/90">{{ specs(listing).join(', ') }}</p>
            <div class="mt-5 flex items-end justify-between gap-4 border-t border-white/25 pt-5">
              <p class="text-xl font-semibold text-accent">
                {{ formatPrice(listing) }}
                <span v-if="listing.price != null && listing.period" class="block text-sm font-normal text-white/90">{{ listing.period }}</span>
              </p>
              <!-- The link covers the whole panel. -->
              <RouterLink
                :to="listingPath(listing)"
                class="shrink-0 rounded-full after:absolute after:inset-0"
              >
                <!-- The hover effect sits on this span: on the link it would shrink the link's area to the circle. -->
                <span class="flex size-12 items-center justify-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:scale-110">
                  <AppIcon name="arrow" class="size-5" />
                </span>
                <span class="sr-only">View {{ listing.title }}</span>
              </RouterLink>
            </div>
          </div>

          <!-- When this line finishes, the next panel opens. It does not run on small screens or with reduced motion. -->
          <span
            v-if="index === active && seen && listings.length > 1"
            class="slide-timer absolute inset-x-0 bottom-0 hidden h-1 origin-left bg-gold motion-reduce:!hidden lg:block"
            :class="{ 'is-paused': paused || !inView }"
            aria-hidden="true"
            @animationend="next"
          />
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .rise:not(.is-seen) {
    opacity: 0;
  }
  .rise.is-seen {
    animation: rise 0.9s var(--rise-delay, 0ms) cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }
  @media (min-width: 64rem) {
    .details-open > * {
      animation: rise-small 0.6s 0.3s ease-out backwards;
    }
    .details-open > :nth-child(n + 3) {
      animation-delay: 0.4s;
    }
    /* Fades only: moving this row would shrink its link's area while it plays. */
    .details-open > :last-child {
      animation-name: fade;
      animation-delay: 0.5s;
    }
  }
}
.slide-timer {
  animation: fill 6s linear both;
}
.slide-timer.is-paused,
.group\/row:hover .slide-timer,
.group\/row:focus-within .slide-timer {
  animation-play-state: paused;
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(4rem);
  }
}
@keyframes rise-small {
  from {
    opacity: 0;
    transform: translateY(1.25rem);
  }
}
@keyframes fade {
  from {
    opacity: 0;
  }
}
@keyframes fill {
  from {
    transform: scaleX(0);
  }
}
</style>
