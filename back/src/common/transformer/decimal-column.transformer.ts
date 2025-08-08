import { ValueTransformer } from 'typeorm';
export class StringToNumberTransformer {
  to(data: number): number {
    return data;
  }
  from(data: string): number {
    return parseFloat(data);
  }
}

export class DecimalToIntegerTransformer implements ValueTransformer {
  to(value: number): number {
    return Math.ceil(value * 100);
  }

  from(value: number): number {
    return value / 100;
  }
}
export class DecimalTransformer implements ValueTransformer {
  to(value: number): number {
    return Number(value);
  }

  from(value: number): number {
    return Number(value);
  }
}
