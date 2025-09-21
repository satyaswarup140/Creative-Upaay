// store.js
import { createStore, combineReducers } from "redux";
import tasksReducer from "./tasksReducer";

const rootReducer = combineReducers({ tasks: tasksReducer });

const saveToLocalStorage = state => {
  localStorage.setItem("appState", JSON.stringify(state));
};

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("appState");
  return data ? JSON.parse(data) : undefined;
};

const store = createStore(rootReducer, loadFromLocalStorage());

store.subscribe(() => saveToLocalStorage(store.getState()));

export default store;
