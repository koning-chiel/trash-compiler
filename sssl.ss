// v0.1
// Superscript Standard Library
// const Namespace SSSL = {
//     const Namespace compiler = {
//         Type BaseSymbol = this.match(/'.'|'\\.'/)
//         Type BaseStr = this.match(/'.+'|'\.+'/)
//         Type BaseNum = this.match(/'.+'|'\.+'/)
//         Type BaseStr = this.match(/'.+'|'\.+'/)
//         Type ThisInterface = {}
//         Unk getType(Unk var) {}
//     }
//     this.global = true
// Type Bool = this.value == "true" || this.value == "false"
Type Any = true
Type typeof(Unk x) {
    return $x
}
//     compiler.ThisInterface getThis() {
//         Any value = ... // value variable is local and defined earlier
//         return {
//             value: value,
//             type: $(this.value),
//             match: Bool (Type type) {
//                 return this.type == $type
//             }
//         }
//     }
//     Num numToString(Str input) {
//         const Type NumberString = this.match(/"[0-9]"/)
//         if($(input as Unk) == NumberString) {
//             return input as Unk as Num
//         } else {
//             throw (`Could not convert {input} to a Num, because it did not match to a number`)
//         }
// } 
//     Type Arr extends compiler.BaseArr = this.c
// }
// export SSSL