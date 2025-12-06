// throlling is a basic concept used for performance optimization

const expensiveFunc = function () {
  console.log("Expensive");
};
const limit = 200;
const betterFunction = throttle(expensiveFunc, limit);

const trollle = function (fn, limit) {
  let flag = true;
  return function () {
    if (flag) {
      fn();
      flag = false;
      setTimeout(() => {
        flag = true;
      }, limit);
    }
  };
};
