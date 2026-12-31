import createStandard from "@standardised/core";
import { Alpha2Codes, Alpha3Codes, NumericCodes, type Alpha2Code, type Alpha3Code, type NumericCode } from "./data/dataset";


const ISO3166_1: ReturnType<typeof createStandard<string, "Alpha2" | "Alpha3" | "Num">> = createStandard(
  "ISO 3166-1: Country Codes",
  "either https://unctadstat.unctad.org/EN/Classifications/DimCountries_Transcode_Iso3166-1_UnctadStat.pdf or https://www.iso.org/publication/PUB500001.html",
  {
    "Alpha2": (x) => Alpha2Codes.includes(x.toUpperCase() as Alpha2Code),
    "Alpha3": (x) => Alpha3Codes.includes(x.toUpperCase() as Alpha3Code),
    "Num": (x) => NumericCodes.includes(x as NumericCode),
  }
);


export default ISO3166_1;