const IDs: readonly [HumanID, InternalID][] = [
  ["ISO 3166-1 Country Codes", "0ebfe729-949d-49db-829c-4ba02158852f"],
] as const satisfies readonly [HumanID, InternalID][];

/**
 * desc -> Description
 *
 * avImp -> Available Implementations
 */
const meta: Record<
  InternalID,
  { title: HumanID; desc: string; avImp: string[] }
> = {
  [IDs[0][1]]: {
    title: IDs[0][0],
    desc: "An implementation of the ISO 3166-1 Standards, defining the Alpha-2, Alpha-3 and Numeric Codes representing 249 countries, territories and areas of geographical interest.",
    avImp: ["JavaScript", "TypeScript"],
  },
};
