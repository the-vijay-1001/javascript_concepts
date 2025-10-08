/*

 *What is Recursion 
    Recursion is a programming technique where a function calls itself to solve smaller instances of the same problem until it reaches a base case (a condition to stop).

 *Why use recursion?
    :- To solve problems naturally defined by smaller subproblems
    :- To write cleaner and more readable code for certain tasks (like tree traversal, factorial, Fibonacci)

 *Important
    :- Always have a base case or the recursion will go on forever and cause a stack overflow error.
    :- Recursive calls use call stack memory, so deep recursion can lead to performance issues.

 */

function factorial(n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

console.log(factorial(5));
