// import 'dart:io';

// void main(){
//   String a=stdin.readLineSync()??"guest";
//   print("Hello $a");


//   String ?
// }

void main() {
  try {
    int a = 10;
    int b = 0;

    int result = a ~/ b;   // may cause exception
    print(result);
  } on IntegerDivisionByZeroException {
    print("Error: Cannot divide by zero");
  } catch (e) {
    print("Unknown error: $e");
  } finally {
    print("Program finished");
  }
}
