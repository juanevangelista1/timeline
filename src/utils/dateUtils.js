const DAY_IN_MILLISECONDS = 1000 * 60 * 60 * 24;

export const parseDate = (dateString) => {
	const [year, month, day] = dateString.split('-').map(Number);
	return new Date(year, month - 1, day);
};

export const getDaysBetween = (startDate, endDate) => {
	const startMillis = startDate.getTime();
	const endMillis = endDate.getTime();
	return Math.round((endMillis - startMillis) / DAY_IN_MILLISECONDS);
};

export const addDays = (date, days) => {
	const newDate = new Date(date);
	newDate.setDate(newDate.getDate() + days);
	return newDate;
};

export const getTimelineYearBoundaries = (items) => {
	if (items.length === 0) {
		const today = new Date();
		const currentYear = today.getFullYear();
		return {
			timelineStart: new Date(currentYear, 0, 1),
			timelineEnd: new Date(currentYear + 1, 5, 30),
		};
	}

	const firstItemYear = new Date(
		Math.min(...items.map((item) => parseDate(item.start).getTime()))
	).getFullYear();

	const timelineStart = new Date(firstItemYear, 0, 1);
	const timelineEnd = new Date(firstItemYear + 1, 5, 30);

	return { timelineStart, timelineEnd };
};
