<!-- Date button that opens a calendar. The value is a YYYY-MM-DD string, or '' when empty. -->
<script setup>
import { parseDate } from '@internationalized/date'
import {
  CalendarCell, CalendarCellTrigger, CalendarGrid, CalendarGridBody, CalendarGridHead, CalendarGridRow,
  CalendarHeadCell, CalendarHeader, CalendarHeading, CalendarNext, CalendarPrev, CalendarRoot,
  PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger,
} from 'reka-ui'
import { computed, ref } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  labelId: { type: String, required: true },
  min: { type: String, default: '' },
  required: { type: Boolean, default: false },
})
defineOptions({ inheritAttrs: false })
const model = defineModel({ type: String, default: '' })

const open = ref(false)
const toDate = (value) => (value ? parseDate(value) : undefined)
const text = computed(() =>
  model.value
    ? new Date(`${model.value}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })
    : 'Choose a date',
)
function choose(date) {
  model.value = date?.toString() ?? ''
  open.value = false
}
const arrow = 'flex size-11 cursor-pointer items-center justify-center rounded-full text-accent hover:bg-gold/15 data-disabled:cursor-default data-disabled:opacity-30'
</script>

<template>
  <PopoverRoot v-model:open="open" modal>
    <PopoverTrigger
      :id="id"
      v-bind="$attrs"
      :aria-labelledby="`${labelId} ${id}`"
      class="field flex cursor-pointer items-center justify-between gap-3 text-left data-[state=open]:border-gold"
    >
      <span class="truncate" :class="{ 'text-muted': !model }">{{ text }}</span>
      <AppIcon name="shortlet" class="size-5 shrink-0 text-accent" />
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent align="start" :side-offset="8" :collision-padding="12" :aria-label="label" class="popup max-h-(--reka-popover-content-available-height) overflow-y-auto p-3">
        <CalendarRoot
          v-slot="{ weekDays, grid }"
          :model-value="toDate(model)"
          :default-placeholder="toDate(model || min)"
          :min-value="toDate(min)"
          :week-starts-on="1"
          locale="en-GB"
          weekday-format="short"
          initial-focus
          prevent-deselect
          @update:model-value="choose"
        >
          <CalendarHeader class="flex items-center justify-between">
            <CalendarPrev :class="arrow" aria-label="Previous month"><AppIcon name="chevron" class="size-5 rotate-90" /></CalendarPrev>
            <CalendarHeading class="font-medium text-accent" />
            <CalendarNext :class="arrow" aria-label="Next month"><AppIcon name="chevron" class="size-5 -rotate-90" /></CalendarNext>
          </CalendarHeader>
          <CalendarGrid v-for="month in grid" :key="month.value.toString()" class="mt-2 border-collapse">
            <CalendarGridHead>
              <CalendarGridRow>
                <CalendarHeadCell v-for="day in weekDays" :key="day" class="h-8 w-10 text-xs font-normal text-muted">{{ day }}</CalendarHeadCell>
              </CalendarGridRow>
            </CalendarGridHead>
            <CalendarGridBody>
              <CalendarGridRow v-for="(week, i) in month.rows" :key="i">
                <CalendarCell v-for="date in week" :key="date.toString()" :date="date" class="p-0">
                  <CalendarCellTrigger
                    :day="date"
                    :month="month.value"
                    class="flex size-10 cursor-pointer items-center justify-center rounded-full text-sm outline-none hover:bg-gold/20 focus-visible:ring-2 focus-visible:ring-fg data-disabled:cursor-default data-disabled:bg-transparent data-disabled:text-muted/40 data-outside-view:invisible data-selected:bg-gold data-selected:font-medium data-selected:text-ink data-today:not-data-selected:border data-today:not-data-selected:border-gold"
                  />
                </CalendarCell>
              </CalendarGridRow>
            </CalendarGridBody>
          </CalendarGrid>
        </CalendarRoot>
        <button v-if="model && !required" type="button" class="mt-2 min-h-11 w-full cursor-pointer rounded-full text-sm font-medium text-accent hover:bg-gold/15" @click="choose()">
          Clear date
        </button>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
