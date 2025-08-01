const Main = () => {
  //fx for the onClick
  const handleClick = () => {
    console.log("Iclicked");
  };

  let ingredientsArray = ["c", "k", "p"];
  const ingredientes = ingredientsArray.map((item) => (
    <li key={item}>{item}</li>
  ));

  const handleSubmit = (event) => {
    event.preventDefault();
    //GET THE FORM DATA
    const formdata = new FormData(event.currentTarget);
    const newIngredient = formdata.get("name_ingredient");
    ingredientsArray.push(newIngredient);
  };
  return (
    <main>
      <form onSubmit={handleSubmit} className="add-ingre-form" action="">
        <input
          type="text"
          placeholder="e.g. onion"
          aria-label="Add Ingredient"
          name="name_ingredient"
        />
        <button>+ Add Ingredient</button>
      </form>
      <ul>{ingredientes}</ul>
    </main>
  );
};
export default Main;
