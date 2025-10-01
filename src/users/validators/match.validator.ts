import { ValidatorConstraint, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
// adaptador personalizado para validar que dos campos coincidan
@ValidatorConstraint({ name: 'Match', async: false })
export class Match implements ValidatorConstraintInterface {
  validate(value: any, args: ValidationArguments) {
    const [relatedPropertyName] = args.constraints;
    return value === (args.object as any)[relatedPropertyName];
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} must match ${args.constraints[0]}`;
  }
}