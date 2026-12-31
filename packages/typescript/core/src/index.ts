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

  readonly check = (format: F, value: T) => {
    const valid = this.#verifiers[format](value);
    return {
      valid,
      message: valid
        ? "OK"
        : `Error - Value "${value}" is not compliant with format "${format}" in "${this.#metadata.name}" Standard, please refer to ${this.#metadata.referenceStandard} for more information.`,
    } as const;
  };
}

const createStandard = <VerifierValueType, FormatNames extends string>(
  name: string,
  referenceStandard: string,
  verifiers: Record<FormatNames, (x: VerifierValueType) => boolean>,
) =>
  new BaseStandard<FormatNames, VerifierValueType>({
    name,
    referenceStandard,
    verifiers,
  });



export default createStandard;