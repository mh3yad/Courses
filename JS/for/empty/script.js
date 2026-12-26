const prices = [30, 25, 40, 20]
const budget = 100;
total = 0;
for (let i = 0; i < prices.length; i++) {
  if (total + prices[i] > budget) {
    break;
  }
  total = total + prices[i];
}
console.log(total)