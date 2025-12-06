export interface QuoteParams {
  inputMint: string;
  outputMint: string;
  amountUi: number;
  slippageBps?: number;
  connectors?: Array<{
    id: string;
    fn: (params: QuoteParams) => Promise<QuoteResult | null>;
  }>;
}

export interface QuoteResult {
  venue: string;
  inMint: string;
  outMint: string;
  inAmountUi: number;
  outAmountUi: number;
  priceImpactPct: number | null;
  raw: any;
  connectorId?: string;
}

export function scanVenues(params: QuoteParams): Promise<QuoteResult[]>;

export function sortRoutes(routes: QuoteResult[]): QuoteResult[];

export function getBestFromList(routes: QuoteResult[] | null | undefined): QuoteResult | null;

export function getBestRoute(params: QuoteParams): Promise<QuoteResult | null>;

export interface QuantoraAPI {
  scanVenues: typeof scanVenues;
  sortRoutes: typeof sortRoutes;
  getBestFromList: typeof getBestFromList;
  getBestRoute: typeof getBestRoute;
}

declare const Quantora: QuantoraAPI;

export default Quantora;
