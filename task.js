const alphabet = "абвгдеёжзийклмнопрстуфхцчшщъыьэюя";

function decryptVigenere(shifr, key) {
  shifr = shifr.toLowerCase();
  key = key.toLowerCase();

  let result = "";
  let keyPos = 0;

  for (let i = 0; i < shifr.length; i++) {
    const shifrLetter = shifr[i];
    const shifrIndex = alphabet.indexOf(shifrLetter);

    const kshifrLetter = key[keyPos % key.length];
    const keyIndex = alphabet.indexOf(kshifrLetter);

    let resultIndex = (shifrIndex - keyIndex) % alphabet.length;
    if (resultIndex < 0) resultIndex += alphabet.length;

    result += alphabet[resultIndex];
    keyPos++;
  }

  return result;
}

const shifr =
  "ЧЫВОКЭОЧЗТПЙВХРУЕЮЗБШИЗЗСЩПЬСТЩТТСЯШЕХЗУМЛЩВЬУЯЮГЫУР";

const keys = [
  "физика",
  "карго",
  "транспорт",
  "астрономия",
  "трофей",
  "математика",
  "засуха",
  "автомобиль",
  "велосипед",
  "аналитика"
];

for (let i = 0; i < keys.length; i++) {
  const key = keys[i];
  const razshifr = decryptVigenere(shifr, key);
  console.log(key + ": " + razshifr);
}
