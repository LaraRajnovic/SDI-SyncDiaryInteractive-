<template>
  <q-page padding>
    <div class="q-pa-md row items-start q-gutter-md">
      <h4 v-if="tekstGreske">{{ tekstGreske }}</h4>
      <q-card class="my-card bg-secondary text-white" v-for="item in tim" :key="item">
        <q-card-section>
          <div class="text-h6">{{ item.Naziv }}</div>
          <div class="text-subtitle2">{{ item.Opis }}</div>
          <div class="text-subtitle3">{{ item.Datum_osnivanja }}</div>
        </q-card-section>

        <q-card-section>
        </q-card-section>

        <q-separator dark />

        <q-card-actions>
          <q-btn flat @click="OtvoriTim(item)">Uredi tim</q-btn>
          <q-btn flat @click="IzbrisiTim(item)">Izbriši tim</q-btn>
        </q-card-actions>
      </q-card>
    </div>
    <div class="q-pa-md">
    <q-btn @click="NoviTim">Novi tim</q-btn>
    </div>
  </q-page>
</template>

<script setup>
import {ref, onMounted} from 'vue'
import { useRouter } from 'vue-router'

const tim = ref([])
const router = useRouter()
const tekstGreske = ref('')

async function UcitajTimove() {
  try {

  const response = await fetch("api/timovi", {method: "GET"})
  const data = await response.json()
  tim.value = data
  
  console.log(data)
  } catch (error) {
    console.log("Greška servera", error)
    tekstGreske.value = "Pokreni server ../backend/index.cjs za dohvat podataka!"
  }
}

function OtvoriTim(i) {
  router.push({
    path: `/tim/${i.Sifra_tima}`,
  })
}

async function IzbrisiTim(i) {
  const response = await fetch(`/api/timovi/${i.Sifra_tima}`, {method: "DELETE"})
  const data = await response.json()

  console.log(data)
  UcitajTimove() //Refresha timove
}

function NoviTim(i){
  router.push({
    path: "/tim/novi",
  })
}

onMounted(() => {
  UcitajTimove()
})
</script>
