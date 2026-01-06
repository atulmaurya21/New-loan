import CryptoJS from 'crypto-js';

const AES_SECRET = process.env.NEXT_PUBLIC_AES_SECRET || 'default_secret_key_32byteslong!';

export function encryptAES256(data: string): string {
  return CryptoJS.AES.encrypt(data, AES_SECRET).toString();
}

export function decryptAES256(ciphertext: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, AES_SECRET);
  return bytes.toString(CryptoJS.enc.Utf8);
}
