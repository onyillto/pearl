<script setup>
import { reactive } from 'vue'
import { contactErrors } from '@/lib/validate'
import FormCheckbox from './FormCheckbox.vue'
import FormField from './FormField.vue'
import WhatsappForm from './WhatsappForm.vue'

const roles = ['Landlord', 'Developer', 'Shortlet owner', 'Agent or representative', 'Other']
const types = ['Apartment', 'House', 'Land', 'Shortlet', 'Commercial', 'Other']
const needs = ['Marketing', 'Tenant sourcing', 'Shortlet promotion', 'Management support', 'Sale', 'Other']

const form = reactive({
  name: '', phone: '', email: '', role: roles[0], city: '', area: '', type: types[0], need: needs[0], details: '',
  authority: false, consent: false,
})

const validate = () => ({
  ...contactErrors('owner', form),
  'owner-city': form.city.trim() ? '' : 'Enter the city.',
  'owner-area': form.area.trim() ? '' : 'Enter the neighbourhood.',
  'owner-details': form.details.trim() ? '' : 'Tell us a little about the property.',
  'owner-authority': form.authority ? '' : 'Confirm that you own the property or are authorised to represent the owner.',
  'owner-consent': form.consent ? '' : 'Agree to this so our team can respond to you.',
})
const message = () => [
  'Hello Pearl, I have a property I would like to list.',
  `Name: ${form.name.trim()}`,
  `Phone: ${form.phone.trim()}`,
  !!form.email.trim() && `Email: ${form.email.trim()}`,
  `I am a: ${form.role}`,
  `Location: ${form.area.trim()}, ${form.city.trim()}`,
  `Property type: ${form.type}`,
  `Service needed: ${form.need}`,
  `Details: ${form.details.trim()}`,
  'I confirm that I am the owner or an authorised representative.',
]
</script>

<template>
  <WhatsappForm heading="Tell us about your property" :validate="validate" :message="message">
    <template #default="{ errors }">
      <FormField id="owner-name" v-model="form.name" label="Full name" autocomplete="name" required :error="errors['owner-name']" />
      <div class="grid gap-5 sm:grid-cols-2">
        <FormField id="owner-phone" v-model="form.phone" label="Phone or WhatsApp" type="tel" autocomplete="tel" required :error="errors['owner-phone']" />
        <FormField id="owner-email" v-model="form.email" label="Email" type="email" autocomplete="email" optional :error="errors['owner-email']" />
        <FormField id="owner-role" v-model="form.role" label="I am a" as="select" :options="roles" />
        <FormField id="owner-type" v-model="form.type" label="Property type" as="select" :options="types" />
        <FormField id="owner-city" v-model="form.city" label="City" required :error="errors['owner-city']" />
        <FormField id="owner-area" v-model="form.area" label="Neighbourhood" required :error="errors['owner-area']" />
      </div>
      <FormField id="owner-need" v-model="form.need" label="Service needed" as="select" :options="needs" />
      <FormField id="owner-details" v-model="form.details" label="Property details" as="textarea" maxlength="1000" required :error="errors['owner-details']" />
      <p class="text-sm text-muted">
        Please do not send ownership documents at this stage. You can add photos in the WhatsApp chat.
      </p>
      <FormCheckbox id="owner-authority" v-model="form.authority" :error="errors['owner-authority']">
        I own this property or am authorised to represent the owner.
      </FormCheckbox>
      <FormCheckbox id="owner-consent" v-model="form.consent" :error="errors['owner-consent']">
        I agree that Pearl may use these details to respond to me, as described in the
        <RouterLink to="/privacy" target="_blank" class="underline">privacy policy</RouterLink>.
      </FormCheckbox>
    </template>
    <template #after>
      <p class="mt-3 leading-relaxed text-muted">You can attach photos of the property in the same chat.</p>
    </template>
  </WhatsappForm>
</template>
