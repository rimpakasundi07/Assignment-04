// Problem-01 : Train TT's Fine Calculator

// মোট জরিমানা = টিকিটের মূল ভাড়া + (২০% সারচার্জ) + অতিরিক্ত ৩০ টাকা সার্ভিস চার্জ

function totalFine(fare) {
  if (typeof fare !== "number" || !Number.isFinite(fare) || fare <= 0) {
    return "Invalid";
  }
  const surcharge = fare * 0.2;
  const serviceCharge = 30;
  return fare + surcharge + serviceCharge;
}

console.log(totalFine(200));
