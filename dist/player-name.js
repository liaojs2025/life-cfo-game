export function normalizeNickname(value) {
  const name = typeof value === 'string' ? value.trim().normalize('NFC') : '';
  return /^[\p{L}\p{N}_-]{1,12}$/u.test(name) && !/\p{Default_Ignorable_Code_Point}/u.test(name) ? name : '';
}
