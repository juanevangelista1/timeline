import React, { useMemo } from 'react';
import { addDays } from '../utils/dateUtils';
import { MONTH_NAMES } from '../utils/constants';

export const TimelineHeader = ({ timelineStart, timelineDurationInDays, pixelsPerDay }) => {
	const monthsData = useMemo(() => {
		const months = new Map();
		for (let i = 0; i < timelineDurationInDays; i++) {
			const currentDate = addDays(timelineStart, i);
			const month = currentDate.getMonth();
			const year = currentDate.getFullYear();
			const monthYearKey = `${month}-${year}`;

			if (!months.has(monthYearKey)) {
				months.set(monthYearKey, { name: MONTH_NAMES[month], dayCount: 0, year: year });
			}
			months.get(monthYearKey).dayCount += 1;
		}
		return Array.from(months.values());
	}, [timelineStart, timelineDurationInDays, pixelsPerDay]);

	return (
		<div className='timeline-header'>
			<div className='timeline-header-months'>
				{monthsData.map((month, index) => (
					<div
						key={index}
						className='timeline-header-month'
						style={{ width: month.dayCount * pixelsPerDay }}>
						{month.name} {month.year}
					</div>
				))}
			</div>
		</div>
	);
};
