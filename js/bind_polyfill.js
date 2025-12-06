// this is the polyfill for bind method
// first let's see the working of bind method  we can call this method with any function so it need to be supported on every function
// for that we need to attach the 'mybind' method to function prototype

let name1 = {
  firstName: "Himanshu",
  lastName: "singh",
};

let printFullName = function (state) {
  console.log(this.firstName + " " + this.lastName + this.state);
};

// const res = printFullName.bind(name1);
// res();

Function.prototype.myBind = function (...args) {
  const obj = this;
  const params = args.slice(1);
  return function (...args2) {
    obj.apply(args[0], [...params, ...args2]);
  };
};

const res1 = printFullName.myBind(name1, "uttrakhand");
res1();
