import { round } from "../utils/helpers.js";

class Company {
  constructor(cash, inventoryValue = 0) {
    this.cash = cash; // Available cash
    this.inventory = inventoryValue; // Inventory value
    this.accountsReceivable = 0; // Accounts receivable (credit sales)
    this.accountsPayable = 0; // Accounts payable (credit purchases)
    this.paymentSchedule = {}; // Schedule of future payments (purchases and sales)
    this.data = []; // Stores the company's financial history (every day)
    this.initialCash = cash; // Track initial capital
  }

  // Buy inventory with flexible payment terms
  buy(cost, paymentTerms) {
    // paymentTerms: { cash: 0.1, credit: [{ percentage: 0.9, days: 45 }] }
    const cashPayment = cost * (paymentTerms.cash || 0);
    const creditAmount = cost - cashPayment;

    // Immediate cash payment
    if (cashPayment > 0) {
      this.cash = round(this.cash - cashPayment);
    }

    // Credit payments
    if (creditAmount > 0 && paymentTerms.credit) {
      this.accountsPayable = round(this.accountsPayable + creditAmount);

      paymentTerms.credit.forEach(term => {
        const amount = creditAmount * term.percentage;
        this.updatePaymentSchedule(term.days, "purchase", amount);
      });
    }

    // Add to inventory
    this.inventory = round(this.inventory + cost);
  }

  // Sell with flexible collection terms
  sell(price, cost, collectionTerms) {
    // collectionTerms: { cash: 0.2, credit: [{ percentage: 0.6, days: 30 }, { percentage: 0.2, days: 60 }] }
    const cashCollection = price * (collectionTerms.cash || 0);
    const creditAmount = price - cashCollection;

    // Immediate cash collection
    if (cashCollection > 0) {
      this.cash = round(this.cash + cashCollection);
    }

    // Credit collections
    if (creditAmount > 0 && collectionTerms.credit) {
      this.accountsReceivable = round(this.accountsReceivable + creditAmount);

      collectionTerms.credit.forEach(term => {
        const amount = creditAmount * term.percentage;
        this.updatePaymentSchedule(term.days, "sale", amount);
      });
    }

    // Remove from inventory (COGS)
    this.inventory = round(this.inventory - cost);
  }

  updatePaymentSchedule(daysFromNow, type, amount) {
    // Adds an entry to the payment schedule for a future payment or collection
    if (!this.paymentSchedule[daysFromNow]) {
      this.paymentSchedule[daysFromNow] = [];
    }
    this.paymentSchedule[daysFromNow].push({ type, amount });
  }

  payPurchase(amount) {
    // Processes a payment for a purchase, reducing both cash and accounts payable
    this.cash = round(this.cash - amount);
    this.accountsPayable = round(this.accountsPayable - amount);
  }

  collectSale(amount) {
    // Processes a collection for a sale, increasing cash and reducing accounts receivable
    this.cash = round(this.cash + amount);
    this.accountsReceivable = round(this.accountsReceivable - amount);
  }

  // Calculate Net Operating Funds (NOF)
  calculateNOF() {
    return round(this.inventory + this.accountsReceivable - this.accountsPayable);
  }

  // Calculate Working Capital
  calculateWorkingCapital() {
    return round(this.cash + this.accountsReceivable + this.inventory - this.accountsPayable);
  }

  dailyBalanceData(day) {
    // Store the financial status for a specific day
    const nof = this.calculateNOF();
    const workingCapital = this.calculateWorkingCapital();

    const balance = {
      day: day,
      cash: this.cash,
      inventory: this.inventory,
      accountsReceivable: this.accountsReceivable,
      accountsPayable: this.accountsPayable,
      nof: nof,
      workingCapital: workingCapital,
    };
    this.data.push(balance);
    return balance;
  }
}

export default Company;
