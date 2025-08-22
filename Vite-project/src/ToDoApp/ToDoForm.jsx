const ToDoForm = (props) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (e.target[0].value && e.target[1].value && e.target[2].value) {
      props.callback.add(e.target[0].value, e.target[1].value, e.target[2].value);
      e.target[0].value = "";
      e.target[1].value = "";
      e.target[2].value = "";
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <label for="name">
        Name : {" "}
        <input type="text" id="name"/>
      </label>
      <br />
      <label for="age">
        Age : {" "}
        <input type="text" id="age"/>
      </label>
      <br />
      <label for="id">
        Student Id : {" "}
        <input type="text" id="Id"/>
      </label>
      <br />

      <button type="submit">Submit</button>
    </form>
  );
};
export default ToDoForm;
