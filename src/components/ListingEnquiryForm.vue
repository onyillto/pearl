<script setup>
import { reactive } from 'vue'
import { contactErrors } from '@/lib/validate'
import FormField from './FormField.vue'
import WhatsappForm from './WhatsappForm.vue'

const props = defineProps({ listing: { type: Object, required: true } })

const isShortlet = props.listing.category === 'shortlet'
const now = new Date()
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
const form = reactive({ name: '', phone: '', email: '', date: '', checkOut: '', guests: '', message: '' })

function validate() {
  const errors = contactErrors('enquiry', form)
  const past = form.date && form.date < today
  if (isShortlet) {
    errors['enquiry-date'] = !form.date ? 'Choose a check-in date.' : past ? 'Choose today or a later date.' : ''
    errors['enquiry-checkout'] = form.checkOut && form.checkOut > form.date ? '' : 'Choose a check-out date after check-in.'
    const guests = Number(form.guests)
    const limit = props.listing.guests
    errors['enquiry-guests'] =
      !Number.isInteger(guests) || guests < 1
        ? 'Enter the number of guests.'
        : limit && guests > limit
          ? `This shortlet takes up to ${limit} guests.`
          : ''
  } else {
    errors['enquiry-date'] = past ? 'Choose today or a later date.' : ''
  }
  return errors
}

const message = () => [
  `Hello Pearl, I would like to ${isShortlet ? 'ask about a stay at' : 'request an inspection of'} ${props.listing.title} (ref ${props.listing.reference}).`,
  `Name: ${form.name.trim()}`,
  `Phone: ${form.phone.trim()}`,
  !!form.email.trim() && `Email: ${form.email.trim()}`,
  ...(isShortlet
    ? [`Check-in: ${form.date}`, `Check-out: ${form.checkOut}`, `Guests: ${form.guests}`]
    : [!!form.date && `Preferred inspection date: ${form.date}`]),
  !!form.message.trim() && `Message: ${form.message.trim()}`,
]
</script>

<template>
  <WhatsappForm :heading="isShortlet ? 'Ask about a stay' : 'Request an inspection'" :validate="validate" :message="message">
    <template #default="{ errors }">
      <FormField id="enquiry-name" v-model="form.name" label="Full name" autocomplete="name" required :error="errors['enquiry-name']" />
      <FormField id="enquiry-phone" v-model="form.phone" label="Phone or WhatsApp number" type="tel" autocomplete="tel" required :error="errors['enquiry-phone']" />
      <FormField id="enquiry-email" v-model="form.email" label="Email" type="email" autocomplete="email" optional :error="errors['enquiry-email']" />
      <template v-if="isShortlet">
        <FormField id="enquiry-date" v-model="form.date" label="Check-in" as="date" :min="today" required :error="errors['enquiry-date']" />
        <FormField id="enquiry-checkout" v-model="form.checkOut" label="Check-out" as="date" :min="form.date || today" required :error="errors['enquiry-checkout']" />
        <FormField id="enquiry-guests" v-model="form.guests" label="Number of guests" inputmode="numeric" required :error="errors['enquiry-guests']" />
      </template>
      <FormField v-else id="enquiry-date" v-model="form.date" label="Preferred inspection date" as="date" :min="today" optional :error="errors['enquiry-date']" />
      <FormField id="enquiry-message" v-model="form.message" label="Message" as="textarea" rows="4" maxlength="1000" optional />
      <p class="text-sm text-muted">
        {{ isShortlet ? 'Your stay is not booked' : 'Your inspection is not booked' }} until our team confirms it.
      </p>
    </template>
  </WhatsappForm>
</template>
