import { useState } from "react";

// MUI imports
import Fab from "@mui/material/Fab";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

// React Icons imports
import { FaArrowDownLong } from "react-icons/fa6";
import { TfiReload } from "react-icons/tfi";

// Components import
import FromCurrenciesNames from "./APIs/FromCurrenciesNames";
import ToCurrenciesNames from "./APIs/ToCurrenciesNames";
import ConverSysteme from "./APIs/ConvertSystem";

// My Context
import {
  FromCurrencySymboleContext,
  ToCurrencySymboleContext,
  AmountCurrencySymboleContext,
  ResultCurrencySymboleContext,
} from "./MyContext/CurrencyConverter";

function App() {
  const [FromCurr, setFromCurr] = useState("EUR");
  const [ToCurr, setToCurr] = useState("DZD");
  const [Amount, setAmount] = useState(1);
  const [ResultValue, setResultValue] = useState(null);

  const [turn, setTurn] = useState(false);

  function ReverseCurr() {
    setTurn(true);
    setFromCurr(ToCurr);
    setToCurr(FromCurr);
    setResultValue(null);
    setTimeout(() => {
      setTurn(false);
    }, 1500);
  }

  return (
    <FromCurrencySymboleContext.Provider value={{ FromCurr, setFromCurr }}>
      <ToCurrencySymboleContext.Provider value={{ ToCurr, setToCurr }}>
        <ResultCurrencySymboleContext.Provider
          value={{ ResultValue, setResultValue }}
        >
          <AmountCurrencySymboleContext.Provider value={{ Amount, setAmount }}>
            <>
              {/*  */}
              <header className="my-5 py-2 text-center">
                <h1 className="text-4xl font-bold text-amber-600">
                  Currency Converter
                </h1>
                <p className="font-semibold text-amber-400">
                  Convert between 25+ currencies with real-time exchange rates
                </p>
              </header>
              {/*  */}
              <main className="w-full bg-amber-50 px-4 py-2 shadow-lg rounded-xl ">
                <p className="w-full mb-1">From</p>
                <TextField
                  className="rounded-xl border-2 "
                  sx={{ marginBottom: "10px" }}
                  type="number"
                  value={Amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                  }}
                  inputProps={{
                    min: 0.01,
                    max: 100,
                    step: 0.01,
                  }}
                  fullWidth
                />
                <FromCurrenciesNames />
                {/*  */}
                <div className="w-full text-center my-5">
                  <Fab
                    aria-label="delete"
                    color="primary"
                    size="large"
                    onClick={ReverseCurr}
                    className={turn ? "turn" : ""}
                  >
                    <FaArrowDownLong className="text-2xl" />
                  </Fab>
                </div>
                {/*  */}
                <p className="w-full mb-1">To</p>
                <TextField
                  className="rounded-xl border-2 bg-amber-100"
                  sx={{ marginBottom: "10px" }}
                  type="number"
                  value={ResultValue}
                  inputProps={{
                    min: 0.01,
                    max: 100,
                    step: 0.01,
                  }}
                  fullWidth
                  disabled
                />
                <ToCurrenciesNames />
                <ConverSysteme />
                {/*  */}
                <div className="bg-gray-50 py-4 px-5 flex justify-between my-4 rounded-xl shadow-md">
                  <div className="text-gray-500">
                    <h2>
                      {Amount} {FromCurr} = {ResultValue} {ToCurr}
                    </h2>
                    {/* <p>Last updated: 10:09:56</p> */}
                  </div>
                  <div>
                    <Button startIcon={<TfiReload />}>Refresh</Button>
                  </div>
                </div>
                {/* <CurrenciesNames /> */}
              </main>
            </>
          </AmountCurrencySymboleContext.Provider>
        </ResultCurrencySymboleContext.Provider>
      </ToCurrencySymboleContext.Provider>
    </FromCurrencySymboleContext.Provider>
  );
}

export default App;
