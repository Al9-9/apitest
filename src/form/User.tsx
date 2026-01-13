export function Form() {
  return (
    <form action="POST">
      <div>
        <input type="name" />
        <label htmlFor="name"></label>
      </div>
      <div>
        <input type="lastname" />
        <label htmlFor="lastname"></label>
      </div>
    </form>
  );
}

export default Form;
