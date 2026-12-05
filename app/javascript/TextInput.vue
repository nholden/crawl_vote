<template lang="pug">
  input(type="text" :value="modelValue" v-on:input="updateValue")
</template>

<script>
export default {
  props: {
    modelValue: {
      required: true
    },
    required: {
      default: false
    },
  },

  computed: {
    valid() { return !this.required || !!this.modelValue },
  },

  mounted: function() { this.updateValidity() },

  watch: {
    modelValue() { this.updateValidity() }
  },

  methods: {
    updateValue(e) { this.$emit('update:modelValue', e.target.value) },
    updateValidity() { this.$emit('update-validity', this.valid) }
  }
}
</script>
