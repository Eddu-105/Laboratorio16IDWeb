let jsonOriginal = '{"nombre":"Ana","edad":25}';

let persona = JSON.parse(jsonOriginal);

persona.edad = 30;

let jsonActualizado = JSON.stringify(persona);

console.log("Objeto JS:", persona);
console.log("JSON actualizado:", jsonActualizado);