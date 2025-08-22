import { useReducer } from "react";
import StudentItem from "./StudentItem";
import StudentForm from "./StudentForm";
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD-ITEM":
      return [...state, action.payload];
    case "UPDATE-ITEM":
      return state.map((item) =>
        item.id === action.payload.id ? { ...action.payload } : item
      );
    case "REMOVE-ITEM":
      return state.filter((item) => item.id !== action.payload.id);
    default:
      break;
  }
};
const initialState = [];
const StudentMarkApp = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const callback = {
    add: (item) => {
      dispatch({
        type: "ADD-ITEM",
        payload: item,
      });
    },
    update: (item) => {
      dispatch({
        type: "UPDATE-ITEM",
        payload: item,
      });
    },
    remove: (id) => {
      dispatch({
        type: "REMOVE-ITEM",
        payload: { id },
      });
    },
  };
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Student Marklist</h1>
      <StudentForm callback={callback} />
      <table style={{ width: "80%" }}>
        <tr>
          <th style={{ width: "30%" }}>Name</th>
          <th style={{ width: "15%" }}>Mark 1</th>
          <th style={{ width: "15%" }}>Mark 2</th>
          <th style={{ width: "15%" }}>Mark 3</th>
          <th style={{ width: "15%" }}>Mark 4</th>
          <th style={{ width: "15%" }}>Mark 5</th>
          <th style={{ width: "15%" }}>Update</th>
          <th style={{ width: "15%" }}>Delete</th>
        </tr>
        {state.map((item) => (
          <StudentItem item={item} callback={callback} key={item.id} />
        ))}
      </table>
    </>
  );
};
export default StudentMarkApp;
