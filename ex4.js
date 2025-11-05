const person = {
  name: "UNix",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();
//Dans une fonction classique this fait référence à l'objet qui appelle la méthode