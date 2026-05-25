// 1) შექმენი Triangle (სამკუთხედი) კლასი, რომელიც იღებს სამ გვერდს (a, b, c) და დაამატე მეთოდები:
// getPerimeter(), getArea() , isRightTriangle().

class Triangle {
  constructor(a, b, c) {
    this.a = a;
    this.b = b;
    this.c = c;
  }
  getPerimeter() {
    return this.a + this.b + this.c;
  }
  getArea() {
    let halfPer = this.getPerimeter() / 2;
    // ფორმულაა ეს:
    let area = Math.sqrt(
      halfPer * (halfPer - this.a) * (halfPer - this.b) * (halfPer - this.c),
    );
    return area;
  }
  isRightTriangle() {
    let sidesArr = [this.a, this.b, this.c];
    let sortedArr = sidesArr.sort((a, b) => a - b);
    return (
      sortedArr[0] * sortedArr[0] + sortedArr[1] * sortedArr[1] ===
      sortedArr[2] * sortedArr[2]
    );
  }
}

let triangle1 = new Triangle(3, 4, 5);
console.log(triangle1, triangle1.getArea(), triangle1.isRightTriangle());

// 2) შექმენი Smartphone (სმარტფონი) კლასი property-ებით: brand, model, releaseYear.
// გააკეთე ექსტენშენი GamingPhone, რომელსაც დაემატება gpuScore და batteryCapacity, და დაამატე მეთოდი performanceIndex().

class Smartphone {
  constructor(brand, model, releaseYear) {
    this.brand = brand;
    this.model = model;
    this.releaseYear = releaseYear;
  }
}

class GamingPhone extends Smartphone {
  constructor(brand, model, releaseYear, gpuScore, batteryCapacity) {
    super(brand, model, releaseYear);
    this.gpuScore = gpuScore;
    this.batteryCapacity = batteryCapacity;
  }

  performanceIndex() {
    return this.gpuScore * this.batteryCapacity;
  }
}

let smartphone1 = new Smartphone("Iphone", "17 pro max", 2025);
let gamingPhone1 = new GamingPhone("Asus", "Rog Phone 9", 2024, 1126000, 5800);
console.log(smartphone1, gamingPhone1, gamingPhone1.performanceIndex());

// 3)შექმენი CryptoWallet (კრიპტო საფულე) კლასი, მეთოდებით: deposit(), withdraw(), transfer(), getHistory(),

class CryptoWallet {
  constructor() {
    this.balance = 0;
    this.history = [];
  }
  deposit(num) {
    this.balance += num;
    this.history.push(`deposit: ${num}`);
    return this;
  }
  withdraw(num) {
    if (this.balance < num) {
      console.log("არ არის საკმარისი თანხა");
      return this;
    }
    this.balance -= num;
    this.history.push(`withdraw: ${num}`);
    return this;
  }
  transfer(num) {
    if (this.balance < num) {
      console.log("არ არის საკმარისი თანხა");
      return this;
    }
    this.balance -= num;
    this.history.push(`transfer: ${num}`);
    return this;
  }
  getHistory() {
    return this.history;
  }
}

let wallet1 = new CryptoWallet();
wallet1.withdraw(100);
wallet1.deposit(100).withdraw(40).transfer(20).deposit(200);
console.log(wallet1.getHistory());

// 4)შექმენი Wishlist (სურვილების სია) კლასი, რომელიც ინახავს ნივთებს. მეთოდები: addItem(), deleteItem(id), updateItem()

class Wishlist {
  constructor() {
    this.items = [];
    this.itemsId = 0;
  }
  addItem(item) {
    let itemObj = {
      name: item,
      id: this.itemsId++,
    };
    this.items.push(itemObj);
  }
  deleteItem(id) {
    this.items = this.items.filter((el) => el.id !== id);
  }
  updateItem(id, updatedItem) {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].id === id) this.items[i].name = updatedItem;
    }
  }
  getWishlist() {
    console.log(this.items);
  }
}

let wishlist1 = new Wishlist();
wishlist1.addItem("Bag");
wishlist1.addItem("Notebook");
wishlist1.addItem("Shoes");

wishlist1.deleteItem(1);

wishlist1.addItem("Headphones");
wishlist1.addItem("Hat");

wishlist1.deleteItem(3);
wishlist1.updateItem(2, "Black Shoes");

wishlist1.getWishlist();

// 5)შექმენი Freelancer (ფრილანსერი) კლასი მეთოდით calculateEarnings(), რომელიც დათვლის შემოსავალს შესრულებული
// საათებისა და საათობრივი ტარიფის მიხედვით, დამატებით optional bonus-ს გადამეტებულ საათებზე (მაგ >160 სთ).

class Freelancer {
  constructor(hoursWorked, hourEarning) {
    this.hoursWorked = hoursWorked;
    this.hourEarning = hourEarning;
  }

  calculateEarnings() {
    let normalEarning = 0;
    let optionalBonus = 0;
    if (this.hoursWorked <= 160) {
      normalEarning = this.hoursWorked * this.hourEarning;
    } else {
      let additionalHours = this.hoursWorked - 160;
      normalEarning = 160 * this.hourEarning;
      optionalBonus = additionalHours * this.hourEarning * 2;
    }
    let sum = normalEarning + optionalBonus;
    console.log(sum);
  }
}

let freelancer = new Freelancer(170, 20);
freelancer.calculateEarnings();
