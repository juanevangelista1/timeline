import { useState, useMemo, useCallback } from 'react';
import { assignItemsToLanes } from '../utils/laneAssignment';
import { getTimelineYearBoundaries, parseDate, addDays, getDaysBetween } from '../utils/dateUtils';

const BASE_PIXELS_PER_DAY = 15;
const ZOOM_LEVELS = [0.4, 0.7, 1, 1.5];

export const useTimeline = (initialItems) => {
	const [items, setItems] = useState(() => assignItemsToLanes(initialItems));
	const [zoomIndex, setZoomIndex] = useState(2);
	const [isResizing, setIsResizing] = useState(false);

	const pixelsPerDay = useMemo(() => BASE_PIXELS_PER_DAY * ZOOM_LEVELS[zoomIndex], [zoomIndex]);

	const { timelineStart, timelineEnd } = useMemo(() => getTimelineYearBoundaries(items), [items]);
	const timelineDurationInDays = useMemo(() => {
		return getDaysBetween(timelineStart, timelineEnd) + 1;
	}, [timelineStart, timelineEnd]);

	const lanes = useMemo(() => {
		const laneMap = new Map();
		items.forEach((item) => {
			const lane = laneMap.get(item.lane) || [];
			lane.push(item);
			laneMap.set(item.lane, lane);
		});
		return Array.from(laneMap.values());
	}, [items]);

	const zoomIn = () => setZoomIndex((prev) => Math.min(prev + 1, ZOOM_LEVELS.length - 1));
	const zoomOut = () => setZoomIndex((prev) => Math.max(prev - 1, 0));

	const updateItemPosition = useCallback(
		(itemId, dragDays) => {
			const currentItem = items.find((item) => item.id === itemId);
			if (!currentItem) return;

			const newStart = addDays(parseDate(currentItem.start), dragDays);
			const newEnd = addDays(parseDate(currentItem.end), dragDays);

			if (newEnd < newStart) return;

			const updatedItem = {
				...currentItem,
				start: newStart.toISOString().split('T')[0],
				end: newEnd.toISOString().split('T')[0],
			};

			const newItems = items.map((item) => (item.id === itemId ? updatedItem : item));
			setItems(assignItemsToLanes(newItems));
		},
		[items]
	);

	const updateItemDuration = useCallback(
		(itemId, resizeDays) => {
			const currentItem = items.find((item) => item.id === itemId);
			if (!currentItem) return;

			const originalDuration = getDaysBetween(
				parseDate(currentItem.start),
				parseDate(currentItem.end)
			);
			const newEnd = addDays(parseDate(currentItem.start), originalDuration + resizeDays);
			if (newEnd < parseDate(currentItem.start)) return;

			const updatedItem = { ...currentItem, end: newEnd.toISOString().split('T')[0] };

			const newItems = items.map((item) => (item.id === itemId ? updatedItem : item));
			setItems(assignItemsToLanes(newItems));
		},
		[items]
	);

	return {
		items,
		lanes,
		timelineStart,
		timelineDurationInDays,
		pixelsPerDay,
		isResizing,
		setIsResizing,
		zoomIn,
		zoomOut,
		updateItemPosition,
		updateItemDuration,
	};
};
