import { createReducer } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import { AddTask, DeleteTask, RenameTask, NewNameTask, FilterTask} from "./actions";
const initialState = {
  tasks: [],
  newTaskName: "",
  filter: "",
};

const rootReducer = createReducer(initialState, (bilder) => {
  bilder

    .addCase(AddTask, (state, action) => {
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            id: nanoid(),
            task: action.payload,
          },
        ],
      };
    })
    .addCase(DeleteTask, (state, action) => {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    })
    .addCase(RenameTask, (state, action) => {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, task: action.payload.name }
            : task
        ),
      };
    })
    .addCase(NewNameTask, (state, action) => {
      return {
        ...state,
        newTaskName: action.payload,
      };
    })
    .addCase(FilterTask, (state, action) => {
      return {
        ...state,
        filter: action.payload,
      };
    });
});
export default rootReducer;
