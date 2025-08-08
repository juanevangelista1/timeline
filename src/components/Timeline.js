import React, { useState, useCallback, useRef } from 'react';
import { DndContext } from '@dnd-kit/core';
import { useTimeline } from '../hooks/useTimeline';
import { TimelineItem } from './TimelineItem';
import { TimelineHeader } from './TimelineHeader';
import { parseDate, getDaysBetween } from '../utils/dateUtils';
import '../styles/Timeline.css';

const ZoomInIcon = () => (
	<svg
		width='18'
		height='18'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'>
		<circle
			cx='11'
			cy='11'
			r='8'></circle>
		<line
			x1='21'
			y1='21'
			x2='16.65'
			y2='16.65'></line>
		<line
			x1='11'
			y1='8'
			x2='11'
			y2='14'></line>
		<line
			x1='8'
			y1='11'
			x2='14'
			y2='11'></line>
	</svg>
);
const ZoomOutIcon = () => (
	<svg
		width='18'
		height='18'
		viewBox='0 0 24 24'
		fill='none'
		stroke='currentColor'
		strokeWidth='2'
		strokeLinecap='round'
		strokeLinejoin='round'>
		<circle
			cx='11'
			cy='11'
			r='8'></circle>
		<line
			x1='21'
			y1='21'
			x2='16.65'
			y2='16.65'></line>
		<line
			x1='8'
			y1='11'
			x2='14'
			y2='11'></line>
	</svg>
);

export const Timeline = ({ initialItems }) => {
	const {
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
	} = useTimeline(initialItems);

	const [activeDragItem, setActiveDragItem] = useState(null);
	const resizeData = useRef(null);

	const handleResizing = useCallback(
		(e) => {
			if (!resizeData.current) return;
			const { startX, element, initialWidth } = resizeData.current;
			const deltaX = e.clientX - startX;
			element.style.width = `${Math.max(initialWidth + deltaX, pixelsPerDay)}px`;
		},
		[pixelsPerDay]
	);

	const handleResizeEnd = useCallback(
		(e) => {
			if (!resizeData.current) return;
			const { item, startX } = resizeData.current;
			const deltaX = e.clientX - startX;
			const deltaDays = Math.round(deltaX / pixelsPerDay);

			if (deltaDays !== 0) {
				updateItemDuration(item.id, deltaDays);
			}

			document.removeEventListener('mousemove', handleResizing);
			document.removeEventListener('mouseup', handleResizeEnd);
			resizeData.current = null;
			setIsResizing(false);
		},
		[pixelsPerDay, updateItemDuration, setIsResizing, handleResizing]
	);

	const handleResizeStart = useCallback(
		(e, item) => {
			e.preventDefault();
			e.stopPropagation();
			setIsResizing(true);
			const targetElement = e.target.parentElement;
			resizeData.current = {
				item: item,
				startX: e.clientX,
				initialWidth: targetElement.offsetWidth,
				element: targetElement,
			};
			document.addEventListener('mousemove', handleResizing);
			document.addEventListener('mouseup', handleResizeEnd);
		},
		[setIsResizing, handleResizing, handleResizeEnd]
	);

	const handleDragStart = ({ active }) => {
		if (isResizing) return;
		const item = items.find((i) => i.id === active.id);
		setActiveDragItem(item);
	};

	const handleDragEnd = (event) => {
		const { active, delta } = event;
		if (!activeDragItem) return;

		const dragDays = Math.round(delta.x / pixelsPerDay);
		if (dragDays !== 0) {
			updateItemPosition(active.id, dragDays);
		}
		setActiveDragItem(null);
	};

	const dragModifiers = [
		(args) => {
			const { transform } = args;
			if (!activeDragItem) return transform;

			const offsetDays = getDaysBetween(timelineStart, parseDate(activeDragItem.start));
			const maxNegativeTranslate = -offsetDays * pixelsPerDay;

			const durationDays =
				getDaysBetween(parseDate(activeDragItem.start), parseDate(activeDragItem.end)) + 1;
			const endOffsetDays = offsetDays + durationDays;
			const maxPositiveTranslate = (timelineDurationInDays - endOffsetDays) * pixelsPerDay;

			return {
				...transform,
				x: Math.max(maxNegativeTranslate, Math.min(transform.x, maxPositiveTranslate)),
			};
		},
	];

	return (
		<DndContext
			onDragStart={handleDragStart}
			onDragEnd={handleDragEnd}
			modifiers={dragModifiers}>
			<div className='timeline-container'>
				<div className='timeline-header-controls'>
					<h1>Airtable Timeline</h1>
					<div className='timeline-zoom-controls'>
						<button
							onClick={zoomOut}
							className='timeline-zoom-button'>
							<ZoomOutIcon />
						</button>
						<button
							onClick={zoomIn}
							className='timeline-zoom-button'>
							<ZoomInIcon />
						</button>
					</div>
				</div>
				<div className='timeline-viewport'>
					<div
						className='timeline-canvas'
						style={{ width: timelineDurationInDays * pixelsPerDay }}>
						<TimelineHeader
							timelineStart={timelineStart}
							timelineDurationInDays={timelineDurationInDays}
							pixelsPerDay={pixelsPerDay}
						/>
						<div className='timeline-body'>
							{lanes.map((laneItems, index) => (
								<div
									className='timeline-lane'
									key={index}>
									{laneItems.map((item) => (
										<TimelineItem
											key={item.id}
											item={item}
											timelineStart={timelineStart}
											pixelsPerDay={pixelsPerDay}
											onResizeStart={handleResizeStart}
											isResizing={isResizing}
										/>
									))}
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</DndContext>
	);
};
