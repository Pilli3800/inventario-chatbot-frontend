import { expect } from 'vitest'

export const AUTH_HEADER = {
  headers: {
    Authorization: 'Bearer test-token'
  }
}

export const expectGet = async ({ call, axios, url, params, extra = {} }) => {
  await call()
  expect(axios.get).toHaveBeenCalledWith(url, {
    ...(params !== undefined ? { params } : {}),
    ...extra,
    ...AUTH_HEADER
  })
}

export const expectPost = async ({ call, axios, url, payload, extra = {} }) => {
  await call()
  expect(axios.post).toHaveBeenCalledWith(url, payload, {
    ...extra,
    ...AUTH_HEADER
  })
}

export const expectPut = async ({ call, axios, url, payload, extra = {} }) => {
  await call()
  expect(axios.put).toHaveBeenCalledWith(url, payload, {
    ...extra,
    ...AUTH_HEADER
  })
}

export const expectPatch = async ({ call, axios, url, payload = null, extra = {} }) => {
  await call()
  expect(axios.patch).toHaveBeenCalledWith(url, payload, {
    ...extra,
    ...AUTH_HEADER
  })
}

export const expectDelete = async ({ call, axios, url }) => {
  await call()
  expect(axios.delete).toHaveBeenCalledWith(url, AUTH_HEADER)
}
