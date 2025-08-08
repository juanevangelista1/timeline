import { parseDate } from './dateUtils';

export const assignItemsToLanes = (items) => {
	const sortedItems = [...items].sort(
		(a, b) => parseDate(a.start).getTime() - parseDate(b.start).getTime()
	);

	const laneEndDates = [];
	const assignedItems = [];

	for (const item of sortedItems) {
		let assignedToLane = false;
		const itemStartDate = parseDate(item.start);
		const itemEndDate = parseDate(item.end);

		for (let i = 0; i < laneEndDates.length; i++) {
			if (laneEndDates[i] < itemStartDate) {
				assignedItems.push({ ...item, lane: i });
				laneEndDates[i] = itemEndDate;
				assignedToLane = true;
				break;
			}
		}

		if (!assignedToLane) {
			const newLaneIndex = laneEndDates.length;
			assignedItems.push({ ...item, lane: newLaneIndex });
			laneEndDates.push(itemEndDate);
		}
	}

	return assignedItems;
};
