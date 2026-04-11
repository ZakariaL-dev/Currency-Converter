import { useContext, useEffect } from "react";

// Axios
import axios from "axios";
import {
  AmountCurrencySymboleContext,
  FromCurrencySymboleContext,
  ResultCurrencySymboleContext,
  ToCurrencySymboleContext,
} from "../MyContext/CurrencyConverter";

// I can extract the time but another time

export default function ConverSysteme() {
  const { FromCurr } = useContext(FromCurrencySymboleContext);
  const { ToCurr } = useContext(ToCurrencySymboleContext);
  const { setResultValue } = useContext(ResultCurrencySymboleContext);
  const { Amount } = useContext(AmountCurrencySymboleContext);
  //
  const key = import.meta.env.VITE_API_KEY;
  let ApiURL = `https://api.currencybeacon.com/v1/convert?api_key=${key}&from=${FromCurr}&to=${ToCurr}&amount=${Amount}`;

  useEffect(() => {
    axios
      .get(ApiURL)
      .then(function (response) {
        setResultValue(response.data.value.toFixed(2));
      })
      .catch(function (error) {
        console.error("Error fetching currency data:", error);
      });
  }, [ToCurr, FromCurr, Amount]);
  return <></>;
}
