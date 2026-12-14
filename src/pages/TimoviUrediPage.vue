<template>
  <q-page padding>
     <h3>{{ tim.Naziv }}</h3>
     <h4>{{ tim.Opis }}</h4>
     <h4>{{ tim.Datum_osnivanja }}</h4>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const tim = ref('')

async function UcitajTim() {
  const id = route.params.id  
  const response = await fetch(`api/tim/${id}`)
  const data = await response.json()
  tim.value = data[0]
}

onMounted(() => {
  UcitajTim()
})
</script>
