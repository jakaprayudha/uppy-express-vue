<template>
  <div class="card shadow-sm">
    <div class="card-body">

      <!-- HEADER -->
      <div class="d-flex justify-content-between align-items-center mb-2">
        <h5 class="mb-0">📤 Upload Berkas Pasien</h5>
        <span class="badge bg-primary">PDF • Image • Video</span>
      </div>

      <!-- DESKRIPSI -->
      <p class="text-muted small mb-3">
        Unggah dokumen, gambar, atau video terkait pasien.
      </p>

      <!-- UPPY DASHBOARD -->
      <div ref="dashboard"></div>

      <!-- FOOTER -->
      <div class="mt-3 small text-muted">
        <i class="bi bi-shield-lock me-1"></i>
        File disimpan aman dan tercatat di sistem
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Uppy from '@uppy/core'
import Dashboard from '@uppy/dashboard'
import XHRUpload from '@uppy/xhr-upload'

const dashboard = ref(null)
let uppy = null

onMounted(() => {
  uppy = new Uppy({
    autoProceed: false,
    restrictions: {
      maxNumberOfFiles: 5,
      // maxFileSize: 20 * 1024 * 1024, // 20MB per file
      allowedFileTypes: [
        'application/pdf',
        'image/*',
        'video/*'
      ]
    }
  })

  uppy.use(Dashboard, {
    target: dashboard.value,
    inline: true,
    showProgressDetails: true,
    proudlyDisplayPoweredByUppy: false,
    note: 'PDF / JPG / PNG / MP4 / MOV'
  })

  uppy.use(XHRUpload, {
    endpoint: 'http://localhost:8000/upload',
    fieldName: 'file'
  })

  uppy.on('file-added', (file) => {
    console.log('File ditambahkan:', file.name)
  })

  uppy.on('upload', () => {
    console.log('Upload dimulai')
  })

  uppy.on('complete', (result) => {
    console.log('Upload selesai:', result.successful)
  })
})

onBeforeUnmount(() => {
  uppy?.close()
})
</script>