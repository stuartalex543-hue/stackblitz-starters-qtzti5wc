
import { Conversor } from './conversor.js';

// Criação de uma instância da classe Conversor
const conversor = new Conversor();

// Conversão de 25°C para Fahrenheit
const fahrenheit = conversor.celsiusParaFahrenheit(25);

// Conversão de 10 km para milhas
const milhas = conversor.quilometrosParaMilhas(10);

// Conversão de 150 minutos para horas
const horas = conversor.minutosParaHoras(150);

// Exibição dos resultados
console.log(` `);
console.log(`25°C        = ${fahrenheit}°F`);
console.log(`10 km       = ${milhas} milhas`);
console.log(`150 minutos = ${horas} horas`);
console.log(` `);