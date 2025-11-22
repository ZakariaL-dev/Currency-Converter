import { useContext, useEffect, useState } from "react";

// Axios
import axios from "axios";
import { ToCurrencySymboleContext } from "../MyContext/CurrencyConverter";

export default function ToCurrenciesNames() {
  const [CurrencyNames, setCurrencyNames] = useState(null);
  const { ToCurr, setToCurr } = useContext(ToCurrencySymboleContext);

  let ApiURL = `https://api.currencyfreaks.com/v2.0/supported-currencies`;
  useEffect(() => {
    axios
      .get(ApiURL)
      .then(function (response) {
        // handle success
        let names = response.data.supportedCurrenciesMap;

        const namesArray = Object.entries(names);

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
      })
      .catch(function (error) {
        // handle error
        console.error("Error fetching currency data:", error);
      });
  }, []);
  if (!CurrencyNames) {
    return (
      <select className="bg-amber-200 px-2 py-3 rounded-lg">
        <option value="EUR">EUR - Euro</option>
      </select>
    );
  }

  // Render the select component with the fetched options
  return (
    <select
      className="bg-amber-200 px-2 py-3 rounded-lg"
      value={ToCurr}
      onChange={(e) => setToCurr(e.target.value)}
    >
      {CurrencyNames}
    </select>
  );
}
