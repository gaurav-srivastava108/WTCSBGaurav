const aa = () => {
    return { user: 'name' };
};
console.log(aa());

const bb = () => [1, 2, 3];
console.log(bb());

const user = {
    name: 'name',
    age: 20,
    welcome: function () {
        console.log(`hello ${this.name}`);
        console.log(this);
    }
};

user.welcome();
