//start air condaition

let air = false;
let temp = 0;
let speed = 0;
let mood = "";

function openair() {
  air = true;
  temp = 16;
  speed = 1;
  mood = "cool";
  console.log(
    "Air conditioner turned on with temperature set to 16 and speed set to 1."
  );
}

function closeair() {
  air = false;
  temp = 0;
  speed = 0;
  mood = "";
  console.log("Air conditioner turned oFF");
}

function toggle() {
  if (air == false) {
    openair();
  } else {
    closeair();
  }
}

function tempIncrease() {
  if (air == true) {
    if (temp >= 16 && temp < 30) {
      temp++;

      if (temp > 26) {
        mood = "heat";
      }
      console.log(
        "Temperature is now set to " + temp + " (Mode: " + mood + ")"
      );
    }
  }
}

function tempDecrease() {
  if (air == true) {
    if (temp > 16 && temp <= 30) {
      temp--;

      if (temp <= 26) {
        mood = "cool";
      }

      console.log(
        "Temperature is now set to " + temp + " (Mode: " + mood + ")"
      );
    }
  }
}

function speedUp() {
  if (air == true) {
    speed++;
    if (speed > 3) {
      speed = 1;
    }
    console.log("The fan speed has been increased to " + speed);
  }
}

function changeMood() {
  if (air == true) {
    if (mood == "cool") {
      mood = "heat";
      temp = 28;
      console.log("Mode changed to " + mood + " (Temperature: " + temp + ")");
    } else if (mood == "heat") {
      mood = "cool";
      temp = 17;
      console.log("Mode changed to " + mood + " (Temperature: " + temp + ")");
    }
  }
}

// end air condaition

//////////////////////////////////////////

// start problem 1

let size = "";
let price = 0;
let finalCoffeePrice = 0;

function makeOrder() {
  chooseSize();
  addExtra();
  studenDiscount();
  addVat();
}

function chooseSize() {
  size = prompt("Enter your coffee size ? (s - m - l)");
  if (size == "s") {
    price = 45;
  } else if (size == "m") {
    price = 55;
  } else if (size == "l") {
    price = 65;
  } else {
    alert("Invalid value! Please enter s, m, or l");
    return chooseSize();
  }

  price = price;
  console.log("coffee size " + size + " the price is " + price);
}

function addExtra() {
  let extra = 0;

  let milk = confirm("do you need extra milk ? (+5)");
  if (milk == true) {
    extra += 5;
  }
  let syrup = confirm("do you need extra syrup ? (+7)");
  if (syrup == true) {
    extra += 7;
  }
  let extraShot = confirm("do you need extra extraShot ? (+10)");
  if (extraShot == true) {
    extra += 10;
  }

  price += extra;
  console.log(price);
}

function studenDiscount() {
  let isStudent = confirm("are you studen ?");
  if (isStudent == true) {
    let discount = price * (20 / 100);
    console.log("student discount is " + discount);
    price -= discount;
  }
  console.log(price);
}

function addVat() {
  let vat = price * (14 / 100);
  console.log("vat = " + vat);
  finalCoffeePrice = price + vat;
  console.log("total price is " + finalCoffeePrice);
}

// end problem 1

/////////////////////////////////////

// start problem 2

let base = 20;
let fare = 6.5;
let finalFare = 0;

function calcFare() {
  calcKilo();
  isNight();
  hasPromoCode();
  calcTax();
}

function calcKilo() {
  let kilometter = +prompt("enter the kilometter value ?");
  console.log("kilometter is " + kilometter);
  fare = kilometter * fare + base;
  console.log(fare);
}

function isNight() {
  let nightFare = 0;
  let night = confirm("Are we in the evening?");
  if (night == true) {
    nightFare = (10 / 100) * fare;
    fare = fare + nightFare;
  }
  console.log("night fare is " + nightFare);
  console.log(fare);
}

function hasPromoCode() {
  let promoCode = confirm("do you have a promo code");
  if (promoCode == true) {
    promoCode = prompt("enter the promo code");
    if (promoCode == "SAVE10") {
      let discount = (10 / 100) * fare;
      console.log("discount value is " + discount);
      fare = fare - discount;
    } else if (promoCode == "SAVE30") {
      let discount = (30 / 100) * fare;
      console.log("discount value is " + discount);
      fare = fare - discount;
    }
  }
}

function calcTax() {
  let vat = (14 / 100) * fare;
  finalFare = fare + vat;
  console.log("the final fare is " + finalFare);
}

// end problem 2

///////////////////////////////////////////////////////////

// start problem 3

let normalCost = 350;
let finalCost = 0;

function calcMembership() {
  console.log("The price for one month is " + normalCost);
  monthlyCost();
  privetTraining();
  extraTax();
}

function monthlyCost() {
  let monthes = +prompt("enter your subscription monthes");

  if (monthes >= 1 && monthes < 6) {
    normalCost = normalCost * monthes;
    console.log(normalCost);
  } else if (monthes >= 6 && monthes < 12) {
    let discount = (10 / 100) * normalCost;
    normalCost = (normalCost - discount) * monthes;
    console.log("discount = " + discount);
    console.log("Total after months = " + normalCost);
  } else if (monthes >= 12) {
    let discount = (15 / 100) * normalCost;
    console.log("discount = " + discount);
    normalCost = (normalCost - discount) * monthes;
    console.log("Total after months = " + normalCost);
  }
}

function privetTraining() {
  let peraonalTrainer = confirm("do you need peraonal trainer ?");
  if (peraonalTrainer == true) {
    let trainerCost = 200;
    console.log("trainer cost " + trainerCost);
    normalCost = normalCost + trainerCost;
    console.log("cost after trainer " + normalCost);
  }
}

function extraTax() {
  let vat = (14 / 100) * normalCost;
  console.log("vat = " + vat);
  finalCost = normalCost + vat;
  console.log("Final with VAT = " + finalCost);
}

// end problem 3

////////////////////////////////////

// start problem 4

let itemPrice = 0;
let quantity = 0;
let discount = 0;
let totalPrice = 0;
let finalItemPrice = 0;

function checkOut() {
  startOrder();
  calcShipping();
  hasCoupon();
  addTaxes();
}

function startOrder() {
  itemPrice = +prompt("Enter item price");
  console.log("the item price = " + itemPrice);
  quantity = +prompt("Enter item quantity");
  console.log("the item quantity is = " + quantity);
  totalPrice = itemPrice * quantity;
  console.log("the total price = " + totalPrice);
}

function calcShipping() {
  let shippingFee = 60;
  if (totalPrice >= 1000) {
    shippingFee = 0;
  } else if (totalPrice < 1000 && totalPrice > 0) {
    totalPrice += shippingFee;
  }
  console.log("the shipping fees = " + shippingFee);
  console.log("the total price + shipping fees = " + totalPrice);
}

function hasCoupon() {
  let promoCode = confirm("do you have Coupon ?");
  if (promoCode == true) {
    let discountCode = +prompt("Enter the discount percentage  (10 - 20 - 30)");
    discount = (discountCode / 100) * totalPrice;
    totalPrice -= discount;
  }
  console.log("the discount value  = " + discount);
  console.log("the total price + shipping fees + discount = " + totalPrice);
}

function addTaxes() {
  let vat = (14 / 100) * totalPrice;
  finalItemPrice = totalPrice + vat;

  console.log("the vat value = " + vat);
  console.log("the final price is " + finalItemPrice);
}

// end problem 4

///////////////////////////////////////////////////

// start problem 5

let kwhCost = 0.75;
let extraCost = 1.2;
let netCost = 0;
let finalBillCost = 0;

function calcBill() {
  calcKiloWatt();
  addAdditionalFees();
  addVatFees();
}

function calcKiloWatt() {
  let kiloWatt = +prompt("Enter your kilowatt (100 - 20 - 150)");
  if (kiloWatt > 0 && kiloWatt <= 100) {
    netCost = kiloWatt * kwhCost;
    console.log("the electricity net cost = " + netCost);
  } else if (kiloWatt > 100) {
    let first100 = 100 * kwhCost;
    let extraKwh = kiloWatt - 100;
    let extraFees = extraKwh * extraCost;
    netCost = first100 + extraFees;
    console.log("the first 100KWH cost = " + first100);
    console.log("The cost of all the kilowatts above 100  = " + extraFees);
  }
}

function addAdditionalFees() {
  let serviceFee = 5;
  if (netCost > 0) {
    netCost += serviceFee;
    console.log("the service fee = " + serviceFee);
  }
}

function addVatFees() {
  let vat = (14 / 100) * netCost;
  finalBillCost = netCost + vat;
  console.log("the vat value = " + vat);
  console.log("the final cost for electricity bill  = " + finalBillCost);
}

// end problem 5

//////////////////////////////////////////////

// start problem 6

let bonus = 3;
let score = 0;
let grade = "";
let statusGrade = "";

function calcGrade() {
  getScore();
  addBonus();
  getGrade();
  calcStatus();
}

function getScore() {
  score = +prompt("Enter your score (0–100)");

  console.log("your score is " + score);
}

function addBonus() {
  let attendance = confirm("Did the student have good attendance? (+3 bonus)");
  if (attendance == true) {
    score += bonus;
    console.log("your attendance bonus +" + bonus);
  }

  if (score > 100) {
    score = 100;
  }

  console.log("your final score " + score);
}

function getGrade() {
  if (score > 0 && score <= 100) {
    if (score >= 90) {
      grade = "A";
    } else if (score >= 80) {
      grade = "B";
    } else if (score >= 70) {
      grade = "C";
    } else if (score >= 50) {
      grade = "D";
    } else {
      grade = "F";
    }
  }

  console.log("your grade is " + grade);
  console.log("your final grade & score (" + grade + " " + score + ")");
}

function calcStatus() {
  if (score >= 50) {
    statusGrade = "pass";
  } else {
    statusGrade = "fail";
  }
  console.log("your status is " + statusGrade);
}

// end problem 6

///////////////////////////////////////////

// start problem 7

let amount = 0;
let finalAmount = 0;

function rechargeBalance() {
  getAmount();
  addFee();
  addVatFee();
}

function getAmount() {
  amount = +prompt("Enter your balance amount");
  console.log("your amount is " + amount);
}

function addFee() {
  let extraServiceFee = (2 / 100) * amount;
  console.log("the service fee is " + extraServiceFee);

  if (amount > 0) {
    amount += extraServiceFee;
  }
  console.log("total amount after service fee is " + amount);
}

function addVatFee() {
  let vat = (14 / 100) * amount;
  console.log("the vat value is " + vat);

  finalAmount = amount + vat;

  console.log("the final amount is " + finalAmount);
}

// end problem 7

//////////////////////////////////////////////

// start problem 8

let liters = 0;
let literCost = 0;
let totalCost = 0;
let finalprice = 0;

function calcFuelCost() {
  getFuelInfo();
  howWillPay();
  addDariba();
}

function getFuelInfo() {
  liters = +prompt("Enter total of liters (1 - 10 - 40)");
  console.log("the number of liters is " + liters);
  if (liters > 0) {
    literCost = +prompt("Enter the cost for one liter");
    console.log("the cost of one liter is " + literCost);
    totalCost = liters * literCost;

    console.log("the cost of your liters is " + totalCost);
  } else {
    liters = +prompt(
      "invalid value please" + " Enter total of liters (1 - 10 - 40)"
    );

    return getFuelInfo();
  }
}

function howWillPay() {
  let pay = confirm("do you will pay in cash ?");
  if (pay == true) {
    console.log("payment method is CASH");
    let discount = (5 / 100) * totalCost;
    console.log("the discount amount is " + discount);
    totalCost -= discount;
    console.log("the price after the discount is " + totalCost);
  } else {
    console.log("payment method is VISA and there's no discount");
  }
}

function addDariba() {
  let vat = (14 / 100) * totalCost;
  console.log("the vat value is " + vat);
  finalprice = totalCost + vat;
  console.log("the final price is " + finalprice);
}

// end problem 8

/////////////////////////////////////////////

// start problem 9

let usdRate = 48;
let totalUsd = 0;
let finalTotal = 0;

function calcAmount() {
  getUsdAmount();
  getCommission();
}

function getUsdAmount() {
  console.log("the usd rate is " + usdRate);
  let usdAmount = +prompt("Enter USD amount");
  console.log("the amount you enterd is " + usdAmount);
  if (usdAmount > 0) {
    totalUsd = usdRate * usdAmount;
    console.log("the total is " + totalUsd);
  } else {
    usdAmount = +prompt("invaled value please " + "Enter correct USD amount");
    return getUsdAmount();
  }
}

function getCommission() {
  let commission = (3 / 100) * totalUsd;

  console.log("our commission is " + commission);
  finalTotal = totalUsd - commission;

  console.log("the final price after our commission is " + finalTotal);
}

// end problem 9

///////////////////////////////////

// start problem 10

let hours = 0;
let baseHours = 2;
let basePrice = 10;
let hourRate = 5;
let total = 0;

function calcparking() {
  getTime();
  addQemaModafa();
}

function getTime() {
  hours = +prompt("Enter your parking hours");
  console.log("You entered " + hours + " hours");
  if (hours > 0 && hours <= baseHours) {
    total = basePrice;
    console.log("Parking fee before VAT: " + total);
  } else if (hours > baseHours) {
    let extra = hours - baseHours;
    total = basePrice + extra * hourRate;
    console.log("the parking price is " + total);
  }
}

function addQemaModafa() {
  let vat = (14 / 100) * total;
  console.log("the vat value is " + vat);
  total += vat;
  console.log("the price after vat  is " + total);
}

// end problem 10

////////////////////////////////////////

// start problem 11

let ticketPrice = 100;
let glassesPrice = 20;
let totalTikcetPrice = 0;

function bookAtickt() {
  let watch = confirm("do you wanna watch a movie ?");
  if (watch == true) {
    console.log("normal ticket Price is " + ticketPrice);
    totalTikcetPrice = ticketPrice;
    let glasses = confirm("do you wanna 3D glasses ?");
    if (glasses == true) {
      console.log("the 3D glasses Price is " + glassesPrice);
      totalTikcetPrice += glassesPrice;
      console.log("the price after glasses price is " + totalTikcetPrice);
    }

    let isStudent = confirm("are you Student ?");
    if (isStudent == true) {
      let discount = (15 / 100) * totalTikcetPrice;
      console.log("becuse you are studen you get " + discount + " discount");
      totalTikcetPrice -= discount;
      console.log("the ticket Price after discount is " + totalTikcetPrice);
    }
    extraQemaModafa();
  } else {
    console.log("see you next time");
  }
}

function extraQemaModafa() {
  let vat = (14 / 100) * totalTikcetPrice;
  console.log("the vat value is " + vat);
  totalTikcetPrice += vat;

  console.log("the final ticket price is " + totalTikcetPrice);
}

// end problem 11

//////////////////////////////////////////

// start problem 12

let each = 0;
let totalBill = 0;
let billAmount = 0;


function calcEachAmount() {
  totalBill = +prompt("Enter the total price");
  billAmount = totalBill;
  console.log("the normal bill price is " + billAmount);
  if (totalBill > 0) {
    addServiceTax();
    addQemaModafaTaxes();
    getMembercount();
  } else {
    totalBill = +prompt ("invalid value" + " can you please Enter the total price");
    return calcEachAmount()
  }
}

function addServiceTax() {
  let service = (12 / 100) * billAmount;
  console.log("the service 12% = " + service);
  billAmount += service;
  console.log("the price after service = " + billAmount);
}
function addQemaModafaTaxes() {
  let vat = (14 / 100) * billAmount;
  console.log("the vat 14% = " + vat);
  billAmount += vat;

  console.log("the price after vat = " + billAmount);
}
function getMembercount() {
  each = +prompt("Enter numbers of persons");
  if (each > 0) {
    if (each > 1) {
      billAmount /= each;
      console.log("every person will pay " + billAmount);
    } else {
      console.log("the bill amount is  " + billAmount);
    }
  } else {
    each = +prompt("invalid value " + " please Enter numbers of persons");
    return getMembercount()
  }
}


// end problem 12


////////////////////////////////////////


// start (switch case) task

function switchTask(){
  let studentGrade = +prompt("Enter you grade");
let text = "";

switch (true){
  case (studentGrade >= 0 && studentGrade < 50) :
  text = "fail"
  break;
  case (studentGrade >= 50 && studentGrade < 65) :
  text = "Pass"
  break;
  case (studentGrade >= 65 && studentGrade < 75) :
  text = "good"
  break;
  case (studentGrade >= 75 && studentGrade < 85) :
  text = "very good"
  break;
  case (studentGrade >= 85 && studentGrade <= 100) :
  text = "excellent"
  break;
  default:
  text = "invalid grade"
}

console.log(text)
}

// end (switch case) task