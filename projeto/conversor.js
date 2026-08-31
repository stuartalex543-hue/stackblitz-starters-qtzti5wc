
class Conversor
    {

        // Conversão de Celsius para Fahrenheit
        celsiusParaFahrenheit(celsius)
            {
                return (9 / 5) * celsius + 32;
            }

        // Conversão de quilômetros para milhas
        quilometrosParaMilhas(km)
            {
                return km * 0.621371;
            }

        // Conversão de minutos para horas
        minutosParaHoras(minutos)
            {
                return minutos / 60;
            }
    }

// Exportação da classe
export { Conversor };