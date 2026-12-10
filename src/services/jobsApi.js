
const API_URL = '/api/jobs'

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  if (!response.ok) {
    let message = `Error HTTP ${response.status}`

    try {
      const errorData = await response.json()

      message =
        errorData.message ||
        errorData.title ||
        errorData.error ||
        message
    } catch {
      // Si la respuesta no es JSON, conservamos el error HTTP.
    }

    throw new Error(message)
  }

  if (
    response.status === 204 ||
    response.headers.get('content-length') === '0'
  ) {
    return null
  }

  const text = await response.text()

  if (!text) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

// Admite respuestas directas o envueltas en { data: ... }
function unwrap(result) {
  return result &&
    typeof result === 'object' &&
    !Array.isArray(result) &&
    'data' in result
      ? result.data
      : result
}

// Obtener todos los empleos
export async function getJobs() {
  const result = unwrap(await request(API_URL))

  return Array.isArray(result) ? result : []
}

// Obtener un empleo por ID
export async function getJob(id) {
  return unwrap(await request(`${API_URL}/${id}`))
}

// Crear un empleo
export async function createJob(job) {
  const { id, ...jobWithoutId } = job

  return unwrap(
    await request(API_URL, {
      method: 'POST',
      body: JSON.stringify(jobWithoutId),
    })
  )
}

// Actualizar un empleo
export async function updateJob(id, job) {
  return unwrap(
    await request(`${API_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify({
        ...job,
        id: Number(id),
      }),
    })
  )
}

// Eliminar un empleo
export async function deleteJob(id) {
  return request(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
}
