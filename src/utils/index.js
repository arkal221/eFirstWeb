export const formatCurrency = (amount, currency) => {
    try {
        return new Intl.NumberFormat("fr-FR", {
            style: "currency",
            currency: currency || "USD",
            maximumFractionDigits: 2,
        }).format(amount);
    } catch {
        return `${amount?.toFixed(2) ?? amount} ${currency || ""}`;
    }
};
