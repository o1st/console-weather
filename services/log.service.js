import chalk from 'chalk';
import dedent from 'dedent-js';

export const printError = (error) => {
    console.log(chalk.bgRed(' ERROR '), ' ', error);
}

export const printSuccess = (message) => {
    console.log(chalk.bgGreen(' SUCCESS '), ' ', message);
}

export const printHelp = () => {
    console.log(dedent(`
        ${chalk.bgCyan(' HELP ')}
        Без параметров - вывод погоды
        -h - показать помощь
        -s [CITY] - установить город
        -t [API_KEY] - установить токен
`));
}

export const printWeather = (res, icon) => {
    console.log(
        dedent`${chalk.bgYellow(' WEATHER ')} Погода в городе ${res.name}:
        ${icon}  ${res.weather[0].description}
        Температура: ${res.main.temp} (ощущается как ${res.main.feels_like})
        Влажность: ${res.main.humidity}%
        Скорость ветра: ${res.wind.speed} м/с`
    );
}