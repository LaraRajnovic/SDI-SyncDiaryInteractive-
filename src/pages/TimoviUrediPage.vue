<template>
  <q-page padding>
    <div class="q-pa-md">
      <div class="column" style="max-width: 30%">
        <h6>Naziv tima: </h6>
        <q-input outlined v-model="tim.Naziv" />
        <h6>Opis tima: </h6>
        <q-input outlined v-model="tim.Opis" />
        <h6>Datum osnivanja: </h6>
        <q-field stack-label>
          <template #control>
            <div class="self-center full-width no-outline" tabindex="0">{{ tim.Datum_osnivanja }}</div>
          </template>
        </q-field>
      </div> 
    </div>
    <q-btn @click="spremiTim">Spremi</q-btn>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const tim = ref('')

async function UcitajTim() {
  const id = route.params.id  
  const response = await fetch(`api/tim/${id}`, { method: "GET"})
  const data = await response.json()
  tim.value = data[0]
}

async function spremiTim() {
  const id = route.params.id
  const body = {
    Naziv: tim.value.Naziv,
    Opis: tim.value.Opis,
  }

  const response = await fetch(`api/tim/${id}`, { method: "PUT",
  headers: {"Content-Type":"application/json"}, body: JSON.stringify(body)
})
  const data = await response.text()

  console.log(data)
  UcitajTim()
}

onMounted(() => {
  UcitajTim()
})
</script>
