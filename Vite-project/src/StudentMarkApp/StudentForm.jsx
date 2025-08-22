const StudentForm = (props) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formDOM = e.target;
    const inputs = [...formDOM.querySelectorAll("input")];
    const values = inputs.map((input) => input.value);
    const studObj = {
      id:Date.now(),
      name: values[0],
      mark1: values[1],
      mark2: values[2],
      mark3: values[3],
      mark4: values[4],
      mark5: values[5],
    };
    inputs.forEach((input) => (input.value = ""));
    props.callback.add(studObj);    
  };
  return (
    <form onSubmit={handleSubmit}>
      <table>
        <tr>
          <td>Name :</td>
          <td>
            <input type="text" name="name" />
          </td>
        </tr>
        <tr>
          <td>Mark 1 :</td>
          <td>
            <input type="text" name="mark1" />
          </td>
        </tr>
        <tr>
          <td>Mark 2 :</td>
          <td>
            <input type="text" name="mark2" />
          </td>
        </tr>
        <tr>
          <td>Mark 3 :</td>
          <td>
            <input type="text" name="mark3" />
          </td>
        </tr>
        <tr>
          <td>Mark 4 :</td>
          <td>
            <input type="text" name="mark4" />
          </td>
        </tr>
        <tr>
          <td>Mark 5 :</td>
          <td>
            <input type="text" name="mark5" />
          </td>
        </tr>
        <tr>
          <td></td>
          <td>
            <button type="submit">Submit</button>
          </td>
        </tr>
      </table>
    </form>
  );
};
export default StudentForm;
