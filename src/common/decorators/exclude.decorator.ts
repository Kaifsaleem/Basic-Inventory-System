import { applyDecorators } from '@nestjs/common';
import { Exclude as CTExclude, ExcludeOptions } from 'class-transformer';

export default function Exclude(
  options?: ExcludeOptions,
): PropertyDecorator & ClassDecorator {
  return applyDecorators(
    CTExclude(options),
    (target: new () => void, propertyName: string) => {
      // Storage.addExcludeMetadata({
      //   target: target.constructor,
      //   propertyName: propertyName,
      //   options,
      // });
    },
  );
}
