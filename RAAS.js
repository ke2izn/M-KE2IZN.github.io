import spoken from 'spoken';
import { DateTime } from 'luxon';

const eastern = DateTime.now().setZone('America/New_York');
const time = (eastern.hour + eastern.minute / 60 + eastern.second / 3600).toFixed(2);
const domain = "Mike Hyphen Kilo Echo Two India Zulu November Hypen Romeo Echo Papa Echo Alpha Tango Echo Romeo dot Golf India Tango Hotel Uniform Bravo dot India Oscar"
const testA = "This is the hourly test for the Kilo Echo Two India Zulu November repeater located in West Leyden, New York."
const testB = `For more information about scheduled maintenance, Please visit ${domain}.`
const testC = "This concludes the test. Thank You!"

if (time === 2) {
    spoken.say()
}

