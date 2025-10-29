export interface Streamer {
  streamerId: string;
  walletAddress: string;
  displayName: string;
  profilePictureUrl?: string;
  tipJarLink: string;
  payoutSettings?: Record<string, any>;
  createdAt: number;
  updatedAt: number;
}

export interface Tip {
  tipId: string;
  txHash: string;
  senderWalletAddress: string;
  receiverWalletAddress: string;
  tokenAddress: string;
  amount: string;
  tipAmountUSD: string;
  feeAmount: string;
  netAmount: string;
  message?: string;
  isAnonymous: boolean;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'failed';
  protocolFeePercentage: number;
}

export interface SupportedToken {
  tokenAddress: string;
  symbol: string;
  name: string;
  decimals: number;
  iconUrl?: string;
  isStablecoin: boolean;
  minTipAmountUSD: string;
}

export interface Transaction {
  transactionId: string;
  txHash: string;
  fromAddress: string;
  toAddress: string;
  value: string;
  gasUsed: string;
  gasPrice: string;
  status: 'success' | 'fail';
  timestamp: number;
}
