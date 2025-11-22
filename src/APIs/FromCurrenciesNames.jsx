import { useContext, useEffect, useState } from "react";

// Axios
import axios from "axios";
import { FromCurrencySymboleContext } from "../MyContext/CurrencyConverter";

export default function FromCurrenciesNames() {
  // const APIKey = "d44285ba63998bf3f29c97a4";
  const [CurrencyNames, setCurrencyNames] = useState(null);
  const { FromCurr, setFromCurr } = useContext(FromCurrencySymboleContext);
  let ApiURL = `https://api.currencyfreaks.com/v2.0/supported-currencies`;
  

  useEffect(() => {
    axios
      .get(ApiURL)
      .then(function (response) {
        // handle success
        let names = response.data.supportedCurrenciesMap;
        const namesArray = Object.entries(names);

        // console.log(names);

        const Currencies = namesArray
          .filter(
            ([code, data]) =>
              data.countryCode !== "Crypto" &&
              data.countryName !== "Global" &&
              data.countryName
          )
          .map(([code, data]) => (
            <option key={code} value={code}>
              {code} - {data.currencyName}
            </option>
          ));
        setCurrencyNames(Currencies);
        // console.log(names);
      })
      .catch(function (error) {
        // handle error
        console.error("Error fetching currency data:", error);
      });
  }, []);
  if (!CurrencyNames) {
    return (
      <select className="bg-amber-200 px-2 py-3 rounded-lg">
        <option value="">USD - US Dollar</option>
      </select>
    );
  }
  // Render the select component with the fetched options
  return (
    <select
      className="bg-amber-200 px-2 py-3 rounded-lg"
      value={FromCurr}
      onChange={(e) => setFromCurr(e.target.value)}
    >
      {CurrencyNames}
    </select>
  );
}
