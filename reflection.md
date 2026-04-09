## How you implemented TypeScript features and OOP principles.
- I Added a type safety for all the variables, function parameter and return values.
- I used instanceof operator to check the error object is if specific type to have appropriate error message.
- I used module feature, to import and export the functionalities like taxCalculator and discount calculator. 
### OOP Principles
    - Encapsulation: I implemented by hiding the internal state of the attributes with private modifier for the attributes. So the object's state cannot be modified from outside the class. However, added a getter method for price to get the price of the product.
    - Inheritance: Created custom error classes NetworkError, DataError and HttpError by extending the built-in Error class to throw the proper error.
    - Abstraction: I sperated Tax and discount logic into independent module. So the Product calss which uses these functinality won't be able to see the internal implementation.
## The challenges you encountered and how you overcame them.
- I enountered a challenge in eror handling on how to read the Network error being received. Fixed it by changing the error type to any and the cause of the error as any, then I was able to retrieve the code. 
## How you handled asynchronous operations and error management
 - I created the async function which fetches the product data. And inside the async function I used await to make the code to wait for the response before proceeding to the next line of execution.
 - I wrapped the main function and the fetch with try catch block and fetch function throw the appropriate Error and  main function gracefully handled the message by printing out.
 - I have created the following custom error classs,
    - NetworkError - tested this by switching off the internet to make sure this error being thrown up and prints the exact error message.
    - DataError - This error would be thrown when the returned data is missing with empty value for mandatory attriibute. For now, I validated only the title field.
    - HttpError - This error happens when the api response is not ok with some status code. Teste this by modifying the request api with some speeling mistakes, but not on the hostname.
