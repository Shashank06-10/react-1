function FormSubmitHandler(e) {
// e.preventDefault();
console.log("form was submitted");
}
export default function Form() {
    return (
        <form onSubmit={FormSubmitHandler}>
            <input placeholder="Enter ur Name"/>
            <button>Submit</button>
        </form>
    );
}