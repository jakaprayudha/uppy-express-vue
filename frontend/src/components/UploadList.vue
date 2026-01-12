<template>
  <div class="card shadow-sm mt-4">
    <div class="card-body">
      <h5 class="mb-3">📂 File Terupload</h5>

      <div v-if="loading" class="text-muted">Loading...</div>

      <div v-else-if="error" class="text-danger">
      {{ error }}
      </div>
      <ul class="list-group" v-else>
        <li
          v-for="file in files"
          :key="file.filename"
          class="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <strong>{{ file.filename }}</strong>
            <div class="small text-muted">
              {{ formatSize(file.size) }}
            </div>
          </div>

          <a
            :href="file.url"
            target="_blank"
            class="btn btn-sm btn-outline-primary"
          >
            View
          </a>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const files = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:8000/api/uploads')

    if (!res.ok) {
      throw new Error('Gagal mengambil data uploads')
    }

    files.value = await res.json()
  } catch (err) {
    console.error('Fetch error:', err)
    error.value = err.message
  } finally {
    loading.value = false
  }
})

function formatSize(bytes) {
  return (bytes / 1024 / 1024).toFixed(2) + ' MB'
}
</script>