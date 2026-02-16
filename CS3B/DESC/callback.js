// console.log("first");
// console.log("second");

// console.log("third");

// function aa() {
//     console.log("first");
// }
// //setTimeout(aa, 20000);

// setTimeout(() => {
//     console.log("first");
// }, 2000);

// let cnt=0;
// let id =setInterval(()=> {
//     console.log("hello");
//     cnt++;
//     if(cnt==5){
//         clearInterval(id);
        
//     }
// },2000);

// function roll(num, next) {
//     setTimeout(() => {
//         console.log("Your number is " + num);
//         if (next) next();
//     }, 1000);2
// }

// roll(12212, () => {
//     console.log("Roll is done");
//     roll(12213, () => {
//         console.log("Roll is done");
//         roll(12214, () => {
//             console.log("Roll is done");
//         });
//     });
// });



const uiTeam = ["HTML", "CSS", "JavaScript"];
const flutterTeam = ["Dart", "Flutter", "Firebase"];

function display(teamType, option) {
    switch (teamType) {
        case "ui":
            console.log("UI Team:");
            console.log(uiTeam);
            break;

        case "flutter":
            console.log("Flutter Team:");
            console.log(flutterTeam);
            break;

        case "all":
            const allTeams = [...uiTeam, ...flutterTeam];
            console.log("Merged Team:");
            console.log(allTeams);
            break;

        default:
            console.log("Invalid team type");
    }
}

function showMenu() {
    display("ui");
    display("flutter");
    display("all");
}

// Function call
showMenu();
