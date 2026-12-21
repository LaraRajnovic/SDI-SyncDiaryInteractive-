<template>
  <q-page padding>
    <!-- content -->
    <div class="q-pa-md">
      <div class="column" style="max-width: 30%">
        <h6>Šifra tima: </h6>
        <q-input outlined v-model="Sifra_tima" />
        <h6>Naziv tima: </h6>
        <q-input outlined v-model="Naziv" />
        <h6>Opis tima: </h6>
        <q-input outlined v-model="Opis" />
      </div>
    </div>
    <div class="q-gutter-md">
    <q-btn @click="noviTim">Spremi</q-btn>
    <q-btn @click="natrag">Natrag</q-btn>
    </div>
  </q-page>
</template>

<script setup>
import {ref} from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const Sifra_tima = ref('')
const Naziv = ref('')
const Opis = ref('')

async function noviTim(){
  const response = await fetch("api/tim/novi", {
    method: "POST",
    body: JSON.stringify({
      Sifra_tima: Sifra_tima.value,
      Naziv: Naziv.value,
      Opis: Opis.value,
    }),
    headers: {
      "Content-type" : "application/json"
    }
  })
  const data = await response.json()
  console.log(data)
}

function natrag() {
  router.push({
    path: "/timovi"
  })
}
</script>
