import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Chip, IconButton, Stack } from '@mui/material';
import { Icon } from '@iconify/react';

const DraggableTagList = ({
  extraTags = [],
  onExtraTagsDragEnd,
  onExtraTagEdit,
  onExtraTagDelete,
  classes
}) => {
  return (
    <DragDropContext onDragEnd={onExtraTagsDragEnd}>
      <Droppable droppableId="droppable-list-extra-tags" direction="horizontal">
        {provided => (
          <Stack
            direction="row"
            spacing={1}
            ref={provided.innerRef}
            {...provided.droppableProps}
            sx={{ width: '100%', flexWrap: 'wrap' }}
          >
            {extraTags?.map((tag, index) => (
              <Draggable
                key={tag.id ?? tag._id}
                draggableId={tag.id ?? tag._id}
                index={index}
              >
                {(provided, snapshot) => (
                  <Chip
                    label={
                      <Stack direction="row" spacing={1} alignItems="center">
                        {tag?.title}
                        <IconButton onClick={() => onExtraTagEdit(index)} edge="end" size="small">
                          <Icon icon="iconamoon:edit-light" />
                        </IconButton>
                      </Stack>
                    }
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={snapshot.isDragging ? classes.draggingChip : ''}
                    variant="outlined"
                    sx={{
                      m: 0.5,
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    deleteIcon={
                      <IconButton onClick={() => onExtraTagDelete(index)} edge="end" size="small">
                        <Icon icon="ic:baseline-delete" />
                      </IconButton>
                    }
                    onDelete={() => onExtraTagDelete(index)}
                  />
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </Stack>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default DraggableTagList;
