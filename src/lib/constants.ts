export const EMAIL = 'martvanenck1@gmail.com';
export const GITHUB = 'https://github.com/Mart100';
export const LINKEDIN = 'https://www.linkedin.com/in/mart-van-enckevort-a1b1961a9/';

export const CURRENT_LOCATION = 'Chongqing, China';
export const CURRENT_LOCATION_COORDS = 'CN / 29.5630° N';

const BIRTH_YEAR = 2003;
const BIRTH_MONTH = 12;
const BIRTH_DAY = 29;
const AGE_TIME_ZONE = 'Asia/Shanghai';

/** Age in completed years from 29 Dec 2003, using the calendar date in China. */
export function getAge(now: Date = new Date()): number {
	const parts = new Intl.DateTimeFormat('en-US', {
		timeZone: AGE_TIME_ZONE,
		year: 'numeric',
		month: 'numeric',
		day: 'numeric'
	}).formatToParts(now);

	const year = Number(parts.find((part) => part.type === 'year')?.value);
	const month = Number(parts.find((part) => part.type === 'month')?.value);
	const day = Number(parts.find((part) => part.type === 'day')?.value);

	let age = year - BIRTH_YEAR;
	if (month < BIRTH_MONTH || (month === BIRTH_MONTH && day < BIRTH_DAY)) {
		age -= 1;
	}
	return age;
}
