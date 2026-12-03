export const asset = path => /^(https?:\/\/|\/)/.test(path) ? path : import.meta.env.BASE_URL + path
