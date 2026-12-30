class BaseStandard<F extends string, T> {
  #metadata: {
    name: string;
    referenceStandard: string;
  };

  #verifiers: Record<F, (x: T) => boolean>;

  constructor({
    name,
    referenceStandard,
    verifiers,
  }: {
    name: string;
    referenceStandard: string;
    verifiers: Record<F, (x: T) => boolean>;
  }) {
    this.#metadata = { name, referenceStandard };
    this.#verifiers = verifiers;
  }

  check = (format: F, value: T) => {
    const valid = this.#verifiers[format](value);
    return {
      valid,
      message: valid
        ? "OK"
        : `Error - Value "${value}" is not compliant with format "${format}" in "${this.#metadata.name}" Standard, please refer to ${this.#metadata.referenceStandard} for more information.`,
    } as const;
  };
}

export default function createStandard<T,F extends string>(
  name: string,
  referenceStandard: string,
  verifiers: Record<F, (x: T) => boolean>,
) {
  return new BaseStandard<F, T>({
    name,
    referenceStandard,
    verifiers,
  });
}
