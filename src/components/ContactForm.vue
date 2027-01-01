<script setup>
import { reactive } from 'vue'
import FormField from './FormField.vue'
import WhatsappForm from './WhatsappForm.vue'

const subjects = ['General enquiry', 'Renting or buying', 'Shortlet stay', 'Property management', 'Interior design']
const form = reactive({ name: '', contact: '', subject: subjects[0], message: '' })

const validate = () => ({
  'contact-name': form.name.trim() ? '' : 'Enter your name.',
  'contact-message': form.message.trim() ? '' : 'Write a short message so we know how to help.',
})
const message = () => [
  `Hello Pearl, my name is ${form.name.trim()}.`,
  `Subject: ${form.subject}`,
  !!form.contact.trim() && `Contact me on: ${form.contact.trim()}`,
  '',
  form.message.trim(),
]
</script>

<template>
  <WhatsappForm v-slot="{ errors }" heading="Send an enquiry" :validate="validate" :message="message">
    <FormField id="contact-name" v-model="form.name" label="Full name" autocomplete="name" required :error="errors['contact-name']" />
    <FormField id="contact-contact" v-model="form.contact" label="Phone or email" optional />
    <FormField id="contact-subject" v-model="form.subject" label="Subject" as="select" :options="subjects" />
    <FormField id="contact-message" v-model="form.message" label="Message" as="textarea" maxlength="1000" required :error="errors['contact-message']" />
  </WhatsappForm>
</template>
