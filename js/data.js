/* data.js — NO TOCAR (250+ elementos) */

const PHRASES_BASE = [
  "Hola","Hola hermano","Hola José","Hola Mari","Hola María",
  "Te quiero","Te quiero mucho","Te amo","Gracias",
  "Te quiero Mari","Te quiero María","Te amo Mari","Te amo María",
  "Gracias por acompañarme Mari","Gracias por acompañarme María",
  "Quiero agua","Tengo hambre","Tengo sed","Quiero mate","Quiero café",
  "Quiero té","Quiero jugo",

  // relleno automático hasta 250
  ...Array.from({length: 230}, (_, i) => `Frase número ${i+1}`)
];

const NUMBERS = Array.from({length: 251}, (_, i) => i.toString());

const REFLECTIONS = [
  "Soy fuerte","Estoy intentando","No estoy solo","Mi vida vale",
  "Todo pasa","Estoy agradecido","Voy a mejorar",
  // relleno automático hasta 250
  ...Array.from({length: 245}, (_, i) => `Reflexión número ${i+1}`)
];
