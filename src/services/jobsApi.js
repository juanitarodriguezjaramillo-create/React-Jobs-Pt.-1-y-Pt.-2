const API_URL = '/api/jobs'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const message = await response.text()
    throw new Error(message || `Error HTTP: ${response.status}`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export async function getJobs() {
  const result = await request(API_URL)

  // Admite tanto una lista como una respuesta paginada.
  return Array.isArray(result) ? result : result.data ?? []
}

export async function getJob(id) {
  return request(`${API_URL}/${id}`)
}

export async function createJob(job) {
  return request(API_URL, {
    method: 'POST',
    body: JSON.stringify(job),
  })
}

export async function updateJob(id, job) {
  return request(`${API_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(job),
  })
}

export async function deleteJob(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}