import { useRef, useState } from "react";

const StudentItem = ({ callback, item }) => {
  const [mode, setMode] = useState(false);
  const trRef = useRef(null);
  const updateHandler = () => {
    if (!mode) {
      setMode((pre) => !pre);
      return;
    } else {
      setMode((pre) => !pre);
    }
    const trDOM = trRef.current;
    const values = [...trDOM.querySelectorAll("input")].map(
      (input) => input.value
    );
    const studObj = {
      id: item.id,
      name: values[0],
      mark1: values[1],
      mark2: values[2],
      mark3: values[3],
      mark4: values[4],
      mark5: values[5],
    };
    callback.update(studObj);
  };
  const removeHandler = () => {
    callback.remove(item.id);
  };
  const checkMark = (mark) => {
    if (mark >= 80) {
      return { backgroundColor: "white" };
    } else if (mark >= 40) {
      return { backgroundColor: "orange" };
    } else {
      return { backgroundColor: "red" };
    }
  };
  const checkModeType = (value) => {
    if (mode) {
      return (
        <input type="text" style={checkMark(value)} defaultValue={value} />
      );
    } else {
      return value;
    }
  };
  return (
    <tr ref={trRef}>
      <td>{checkModeType(item.name)}</td>
      <td>{checkModeType(item.mark1)}</td>
      <td>{checkModeType(item.mark2)}</td>
      <td>{checkModeType(item.mark3)}</td>
      <td>{checkModeType(item.mark4)}</td>
      <td>{checkModeType(item.mark5)}</td>
      <td>
        <button onClick={() => updateHandler()}>
          {mode ? "Update" : "Edit"}
        </button>
      </td>
      <td>
        <button onClick={() => removeHandler()}>Delete</button>
      </td>
    </tr>
  );
};
export default StudentItem;
