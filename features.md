# Superscript Features

## Types

### Type Syntax

### List Of Types

- Str (String) a line of text beween double quotation marks:

```cs
Str name = "John"
```

- Num (Number) a real number:

```cs
Num age = 28
Num alsoNegative = -23.65
```

- Func, a Function:

```cs
Num doNothing(Num b) {return b}
```

- Bool, (Boolean) true or false:

```cs
Bool isActive = true
```

- Type, The Identifier of another type:

```cs
Type String = Str
String abc1 = "abc"
Str abc2 = "abc"
// $abc1 == Str
// $abc2 == Str
```

- Unk, An type without type checks
- Any, Same as Unk, except when you use $type it returns Any
- RegExp, a Regular expression between slashes:

```Js
RegExp number = /[0-9]+\.?[0-9]+/
```

- Char Single character between quotation marks:

```cs
Char procent = '%'
```

- Arr Arrays, a list of other types between square brackets:

```cs
Char[] abc = ['a','b','c']
```

- Obj Object, a data structure that can contain infinite values with identifiers:

```js
Obj person = { age: 86, name: "John", alive: true, children: [{name: "Jacob", alive: true, children: [{name: "Bob", alive: true}]}, {name: "Dave", alive: false}]}
```

- Void, something that means that nothing had returned from a function:

```js
Void iDoNotReturn() {}
print(iDoNotReturn()) // void <-- the value is void, but $void == Void
```

- Interface, a type for declaring custom type safety for an object:

```TS
Interface Person = {
    Num age, Str name, Bool alive, Person[] children
}
Person person = { age: 86, name: "John", alive: true, children: [{name: "Jacob", alive: true, children: [{name: "Bob", alive: true}]}, {name: "Dave", alive: false}]} // Person type instead of Obj type
```

- ...

### Type Functions

### Defining Types

#### "Type" Keyword

The "Type" keyword is used for declaring custom types. The syntax for declaring a type is just making a variable of type "Type":

> Type name = *Expression*

The *Expression* is a boolean that determines if something matches the type. The **this** keyword can be used to extract the value of the used type:

> // Matches every string and every number
>
> Type NumberOrString = this.match(Num) || this.match(Str)
>
> // Matches every string except "cheese"
>
> Type StringButNotCheese = this.match(Str) && !this.match("cheese")

The structure of the **this** object:

```JS
Any value = ... // value variable is local and defined earlier
return {
    value: value,
    type: $ this.value,
    match: Bool (Type type) {
        return this.type == $type
    }
}
```

Here are some examples from the SSSL (Standard SuperScript Library):

```JS
// SSSL v0.1
Type Bool = this.value == "true" || this.value == "false"
Type Any = true
Type BaseSymbol = this.match(/'.'|'\\.'/)
```

#### "Interface" Keyword

#### "Enum" Keyword

#### "as" Keyword

The "as" keyword tries to convert a type to another type.

```JS
Unk str = "abc"
Void func(Str a) { ... }
func(str) //Error: Function func() expected a value of type Str, but received Unk
func(str as Str) // no error
```

However, this does not work with every type:

```JS
func(str as Num) // Error: Unable to convert type Str to Num.
```

the compiler does not understand how to convert an string into an number, to make this possible you need your own custom function for type safety, you can use the "var as Unk as Num" method for this.

```JS
Num numToString(Str input) {
    const Type NumberString = this.Match(/"[0-9]"/)
    if($(input as Unk) == NumberString) {
        return input as Unk as Num
    } else {
        throw (`Could not convert {input} to a Num, because it did not match to a number`)
    }
}
```

## Variable Declarations

### Variable Syntax

### Extra Variable Features

## Booleans

Booleans in superscript are mostly the same compared to other languages.

| Operator | Description                | Example                   |
|----------|----------------------------|---------------------------|
| ==       | Is equal to                | (3 == 3) == true          |
| !=       | Is not equal to            | (3 != 3) == false         |
| >        | Is greater than            | (4 > 3) == true           |
| <        | Is less than               | (3 < 4) == true           |
| =>       | Is higher than or equal to | (4 => 4) == true          |
| =<       | Is lower than or equal to  | (4 =< 4) == true          |
| \|\|     | And                        | (true && false) == false  |
| &&       | Or                         | (true \|\| false) == true |
| !        | Not                        | (!true) == false          |

## Function Declarations

### Function Syntax

> returnType FunctionName (Arguments) { Code }

The way to return something in a function is with the "return" keyword.
Here are some examples from the SSSL (Standard SuperScript Library):

```JS
Type typeof(Unk x) {
    return $x
}
```

If you would use Any instead of Unk in the example above, it would always return Any:

```JS
Any any = "abc"
Unk unk = "abc"
print $any // Any
print $unk // Str
```

### Function Arguments

### Extra Function Features

## Custom Syntax Sugar

### $-Syntax

The $-symbol is used to determine the type of an variable. $x is equal to typeof(x), and typeof() is an alias to SSSL.compiler.getType()

```JS
Str a = "abc"
print($a) // prints: Str
$a x = "xyz" // the type of this variable is equal to the type of variable x
print($x == $y) // prints: true
Num getThree() { return 3 }
print($getThree) // prints: Func
$getThree() // will run Func(), so it throws an error. You can also write it like this: $(getThree())
print($(getThree())) // prints: Num
print($"hello") // prints: Str
print($$"hello") // prints: Type
```

### Type Check Syntax

There is an nice way to check the type of an variable and throw an error when it is not the right type.

> variable ? Type

If you write this:

```JS
Str a = "abc"

Type A = this.value == a // same as: this.value == "abc"
Type X = this.value == "xyz"

A test1 = a // type error: `Cannot convert type 'Str' to '(this.value == "abc")'`

A test2 = a?A // no errors

(this.value == "abc") test2 = "abc"?(this.value == "abc") // you do not need to declare custom variables or types for this.

A test3 = a?X // runtime error: `Value 'abc"' is not of type '(this.value == "xyz")'`

Str test4 = 3?"I am a string" // type error: "types 'Num' and 'Str' have no overlap"
```
