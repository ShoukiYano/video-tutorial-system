export const isValidEmail = (email) => {
  return /.+@.+\..+/.test(email || '');
}

export const isNonEmpty = (str) => {
  return (str || '').trim().length > 0;
}

export const isYouTubeUrl = (url) => {
  return /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//.test(url || '');
}
