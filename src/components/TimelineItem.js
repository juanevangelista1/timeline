import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { parseDate, getDaysBetween } from '../utils/dateUtils';
import { PRIORITIES } from '../utils/constants';

export const TimelineItem = ({ item, timelineStart, pixelsPerDay, onResizeStart, isResizing }) => {
	const { attributes, listeners, setNodeRef, transform } = useDraggable({
		id: item.id,
		disabled: isResizing,
	});

	const itemStart = parseDate(item.start);
	const itemEnd = parseDate(item.end);
	const offsetDays = getDaysBetween(timelineStart, itemStart);
	const durationDays = Math.max(getDaysBetween(itemStart, itemEnd) + 1, 1);

	const style = {
		left: `${offsetDays * pixelsPerDay}px`,
		width: `${durationDays * pixelsPerDay}px`,
		backgroundColor: PRIORITIES[item.priority] || PRIORITIES.default,
		transform: transform ? `translateX(${transform.x}px)` : undefined,
	};

	return (
		<div
			ref={setNodeRef}
			className='timeline-item'
			style={style}
			{...listeners}
			{...attributes}>
			<div className='timeline-item-name'>{item.name}</div>
			<div
				className='timeline-item-resize-handle'
				onMouseDown={(e) => onResizeStart(e, item)}
			/>
		</div>
	);
};
