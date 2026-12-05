function sameValueZero(a, b) {
    return a === b || (a !== a && b !== b)
}
console.log(sameValueZero(NaN, 5))