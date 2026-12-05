<template lang="pug">
div
  ul.list-reset.flex
    li.-mb-px.mr-1
      a.tab(href="#" v-on:click.prevent="tab = 1" :class="{ 'tab--selected': tab == 1 }")
        slot(name="first-tab-title")
    li.-mb-px.mr-1
      a.tab(href="#" v-on:click.prevent="tab = 2" :class="{ 'tab--selected': tab == 2 }")
        slot(name="second-tab-title")
  div.p-4.border.rounded(:class = "{ 'rounded-tl-none': tab == 1 }")
    slot(v-if="tab == 1" name="first-tab-content")
    slot(v-if="tab == 2" name="second-tab-content")
</template>

<script>
export default {
  data: function() {
    return {
      tab: 1
    }
  }
}
</script>
