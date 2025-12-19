class Simulator {
  constructor(company, config) {
    this.company = company;
    this.config = {
      // Pricing
      unitCost: config.unitCost || 70,
      unitPrice: config.unitPrice || 100,

      // Sales parameters
      avgDailySales: config.avgDailySales || 10, // average units per day
      salesVariation: config.salesVariation || 0.25, // ±25% randomness
      salesGrowthRate: config.salesGrowthRate || 0.05, // 5% monthly = 0.05/30 per day

      // Inventory management
      targetInventoryDays: config.targetInventoryDays || 15,
      reorderPoint: config.reorderPoint || 0.5, // reorder when inventory drops to 50% of target

      // Payment terms
      collectionTerms: config.collectionTerms || {
        cash: 0.2,
        credit: [
          { percentage: 0.6, days: 30 },
          { percentage: 0.2, days: 60 }
        ]
      },
      paymentTerms: config.paymentTerms || {
        cash: 0.1,
        credit: [
          { percentage: 0.9, days: 45 }
        ]
      },

      ...config
    };

    this.log = [];
    this.insights = [];
    this.currentDay = 0;
  }

  // Generate random sales with variation and growth
  generateDailySales(day) {
    const growthFactor = 1 + (this.config.salesGrowthRate / 30) * day;
    const baseUnits = this.config.avgDailySales * growthFactor;
    const variation = 1 + (Math.random() * 2 - 1) * this.config.salesVariation;
    return Math.max(0, Math.round(baseUnits * variation));
  }

  // Check if we need to reorder inventory
  shouldReorder() {
    const targetInventory = this.config.avgDailySales * this.config.targetInventoryDays * this.config.unitCost;
    const reorderLevel = targetInventory * this.config.reorderPoint;
    return this.company.inventory < reorderLevel;
  }

  // Calculate order quantity to reach target inventory
  calculateOrderQuantity() {
    const targetInventory = this.config.avgDailySales * this.config.targetInventoryDays * this.config.unitCost;
    const currentInventory = this.company.inventory;
    const shortfall = Math.max(0, targetInventory - currentInventory);
    return Math.ceil(shortfall / this.config.unitCost);
  }

  simulate(days) {
    for (let day = 1; day <= days; day++) {
      this.currentDay = day;
      const logSummary = {
        day: day,
        actions: [],
        balance: null,
      };

      // 1. Execute scheduled payments/collections
      if (this.company.paymentSchedule[day]) {
        this.company.paymentSchedule[day].forEach((action) => {
          if (action.type === "purchase") {
            this.company.payPurchase(action.amount);
            logSummary.actions.push(`💸 Paid supplier: -$${action.amount.toFixed(2)}`);
          } else if (action.type === "sale") {
            this.company.collectSale(action.amount);
            logSummary.actions.push(`💰 Collected payment: +$${action.amount.toFixed(2)}`);
          }
        });
        // Clear executed schedule
        delete this.company.paymentSchedule[day];
      }

      // 2. Check and reorder inventory
      if (this.shouldReorder()) {
        const orderQty = this.calculateOrderQuantity();
        if (orderQty > 0) {
          const orderCost = orderQty * this.config.unitCost;
          this.company.buy(orderCost, this.config.paymentTerms);
          logSummary.actions.push(`📦 Purchased ${orderQty} units (cost: $${orderCost.toFixed(2)})`);
        }
      }

      // 3. Generate and process daily sales
      const salesQty = this.generateDailySales(day);
      if (salesQty > 0) {
        const salesRevenue = salesQty * this.config.unitPrice;
        const salesCost = salesQty * this.config.unitCost;

        // Check if we have enough inventory
        if (this.company.inventory >= salesCost) {
          this.company.sell(salesRevenue, salesCost, this.config.collectionTerms);
          logSummary.actions.push(`🛒 Sold ${salesQty} units (revenue: $${salesRevenue.toFixed(2)})`);
        } else {
          logSummary.actions.push(`⚠️  Lost sale: insufficient inventory (${salesQty} units)`);
        }
      }

      // 4. Store daily balance
      const balance = this.company.dailyBalanceData(day);
      logSummary.balance = balance;

      // 5. Store the day log
      if (logSummary.actions.length > 0 || day === 1) {
        this.log.push(logSummary);
      }

      // 6. Generate insights for critical days
      if (balance.cash < 0 && !this.insights.find(i => i.type === 'negative_cash')) {
        this.insights.push({
          type: 'negative_cash',
          day: day,
          message: `Cash becomes negative on Day ${day}: $${balance.cash.toFixed(2)}`,
          severity: 'critical'
        });
      }
    }

    // Generate final insights
    this.generateFinalInsights();
  }

  generateFinalInsights() {
    const data = this.company.data;
    if (data.length === 0) return;

    const finalDay = data[data.length - 1];
    const firstDay = data[0];

    // Cash trend
    const cashChange = finalDay.cash - firstDay.cash;
    const cashChangePercent = (cashChange / firstDay.cash) * 100;

    if (cashChange > 0) {
      this.insights.push({
        type: 'positive_growth',
        message: `Cash increased by $${cashChange.toFixed(2)} (${cashChangePercent.toFixed(1)}%)`,
        severity: 'success'
      });
    }

    // NOF trend
    const nofChange = finalDay.nof - firstDay.nof;
    if (nofChange > 0) {
      this.insights.push({
        type: 'nof_growth',
        message: `NOF growing: +$${nofChange.toFixed(2)} (business expansion)`,
        severity: 'info'
      });
    }

    // Find minimum cash
    const minCash = Math.min(...data.map(d => d.cash));
    const minCashDay = data.find(d => d.cash === minCash);
    if (minCash < 0) {
      this.insights.push({
        type: 'min_cash',
        message: `Lowest cash: $${minCash.toFixed(2)} on Day ${minCashDay.day}`,
        severity: 'warning'
      });
    }

    // Calculate margin
    const margin = ((this.config.unitPrice - this.config.unitCost) / this.config.unitPrice) * 100;
    this.insights.push({
      type: 'margin',
      message: `Operating margin: ${margin.toFixed(1)}%`,
      severity: margin > 25 ? 'success' : 'info'
    });
  }
}

export default Simulator;
