import axios from "axios";


const api = axios.create({
  baseURL: "https://v6.exchangerate-api.com/v6/68decdecff39ad2931f671b5/latest/USD",
});

export const currencyConverter= async (fromCurrency, toCurrency, amount) => {
  return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
};
