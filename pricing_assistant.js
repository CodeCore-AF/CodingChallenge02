//Initialize Variables
let productName = "Thneed";
let costPerUnit = 14.50;
let basePrice = 29.99;
let discountRate = 0.10;
let salesTaxRate = 0.04;
let fixedMonthlyCosts = 1000;

//Initialize and Calculate Product & Pricing Metrics
let discountedPrice = basePrice * (1 - discountRate);
let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);
let isProfitablePerUnit = profitPerUnit > 0;

//Define Main Function
function main() {
    //Output Metric calculation results into console
console.log(`Product name: ${productName}
Discounted Price: $${discountedPrice.toFixed(2)}
Final Price With Tax: $${finalPriceWithTax.toFixed(2)}
Profit per Unit: $${profitPerUnit.toFixed(2)}
Break Even Units: $${breakEvenUnits.toFixed(2)}
Is the Product, ${productName}, Profitable? \n${isProfitablePerUnit}`);
};

//Run Main() Function
main();