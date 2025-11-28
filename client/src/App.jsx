import { useState } from "react";
import SumaController from "./modules/suma.controller";



function App() {
  const [nums, setNums] = useState({
    num1: 0,
    num2: 0
  });

  const [suma, setSuma] = useState(0);

  const handleChange = ({target}) => {
    const {name, value} = target;

    setNums(previous => {
      return {
        ...previous,
        [name]: value
      }
    });
  } 

  const doSuma = async () => {
    setSuma(await SumaController.doSuma(nums));
  }
  return (
    <>
      <nav className="navbar navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            Carlos Galan Hernandez 10-C IDGS
          </a>
        </div>
      </nav>

      <div className="container">
        <h1 className="mt5">Suma de dos numeros</h1>
        <form>
          <div className="mb-3">
            <label className="form-label">Número 1</label>
            <input type="number" onChange={(e) => handleChange(e)} className="form-control"  name="num1" />
          </div>
          <div className="mb-3">
            <label className="form-label">Número 2</label>
            <input type="number" onChange={(e) => handleChange(e)} className="form-control"  name="num2" />
          </div>
          <button type="submit" onClick={(e) => {e.preventDefault(); doSuma();}} className="btn btn-primary">Sumar</button>
        </form>
      </div>
      <hr />
      <h3>Resulatdo: {suma}</h3>
    </>
  );
}

export default App;
