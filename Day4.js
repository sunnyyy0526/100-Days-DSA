let invoices = [1001, 1002, 1003, 1004];

let formattedInvoices = invoices.map(inv => 
    
    { return`INV-${inv}`});

console.log(formattedInvoices);