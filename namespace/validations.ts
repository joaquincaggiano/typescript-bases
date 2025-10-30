namespace Validations {
  export const validateText = (text: string) => {
    return text.length > 3 ? true : false;
  };

  export const validateDate = (date: Date) => {
    return isNaN(date.getTime()) ? false : true;
  };
}

console.log(Validations.validateText("Hola"));
console.log(Validations.validateDate(new Date()));
