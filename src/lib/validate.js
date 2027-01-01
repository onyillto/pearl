// Accepts Nigerian numbers (08012345678, +2348012345678) and international ones.
export const isPhone = (value) => /^(0\d{9,10}|\+?[1-9]\d{7,14})$/.test(value.replace(/[\s().-]/g, ''))
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())

/** Shared checks for the forms that ask for a name, phone and optional email. */
export const contactErrors = (prefix, form) => ({
  [`${prefix}-name`]: form.name.trim() ? '' : 'Enter your name.',
  [`${prefix}-phone`]: isPhone(form.phone) ? '' : 'Enter a valid phone number, such as 08012345678 or +44 7700 900123.',
  [`${prefix}-email`]: !form.email.trim() || isEmail(form.email) ? '' : 'Enter a valid email address, or leave this empty.',
})
