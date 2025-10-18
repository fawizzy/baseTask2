"use client";
import Image from "next/image";
import styles from "./page.module.css";
import { useAccount, useBalance, useConnect, useDisconnect, useChainId } from "wagmi";
import { formatEther } from "viem";
import { base, baseSepolia } from "wagmi/chains";

export default function Home() {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  
  // Get current network balance
  const { data: currentBalance, isLoading: currentBalanceLoading } = useBalance({
    address: address,
  });
  
  // Get Base mainnet balance
  const { data: baseMainnetBalance, isLoading: baseMainnetLoading } = useBalance({
    address: address,
    chainId: base.id,
  });
  
  // Get Base Sepolia balance
  const { data: baseSepoliaBalance, isLoading: baseSepoliaLoading } = useBalance({
    address: address,
    chainId: baseSepolia.id,
  });
  
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  
  const getNetworkName = (chainId: number) => {
    switch (chainId) {
      case base.id:
        return "Base Mainnet";
      case baseSepolia.id:
        return "Base Sepolia";
      default:
        return "Unknown Network";
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.headerWrapper}>
        <div className={styles.walletButton}>
          {isConnected ? (
            <div className={styles.connectedWallet}>
              <span>Connected: {address?.slice(0, 6)}...{address?.slice(-4)}</span>
              <button onClick={() => disconnect()} className={styles.disconnectBtn}>
                Disconnect
              </button>
            </div>
          ) : (
            <button 
              onClick={() => connect({ connector: connectors[0] })}
              className={styles.connectBtn}
            >
              Connect Wallet
            </button>
          )}
        </div>
      </header>

      <div className={styles.content}>
       
        <h1 className={styles.title}>Base Task App</h1>

        <p>
          Connect your wallet to see your ETH balances across Base mainnet and Sepolia networks
        </p>

        {/* Wallet Connection Status and Balances */}
        {isConnected && address ? (
          <div className={styles.walletInfo}>
            <h2 className={styles.componentsTitle}>Wallet Connected</h2>
            <div className={styles.balanceCard}>
              <p><strong>Address:</strong> {address}</p>
              <p><strong>Current Network:</strong> {getNetworkName(chainId)}</p>
              
              <div className={styles.balanceSection}>
                <h3 className={styles.balanceTitle}>Current Network Balance</h3>
                <p><strong>ETH Balance:</strong> {
                  currentBalanceLoading 
                    ? "Loading..." 
                    : currentBalance 
                      ? `${formatEther(currentBalance.value)} ETH`
                      : "0 ETH"
                }</p>
              </div>
              
              <div className={styles.balanceSection}>
                <h3 className={styles.balanceTitle}>Base Mainnet Balance</h3>
                <p><strong>ETH Balance:</strong> {
                  baseMainnetLoading 
                    ? "Loading..." 
                    : baseMainnetBalance 
                      ? `${formatEther(baseMainnetBalance.value)} ETH`
                      : "0 ETH"
                }</p>
              </div>
              
              <div className={styles.balanceSection}>
                <h3 className={styles.balanceTitle}>Base Sepolia Balance</h3>
                <p><strong>ETH Balance:</strong> {
                  baseSepoliaLoading 
                    ? "Loading..." 
                    : baseSepoliaBalance 
                      ? `${formatEther(baseSepoliaBalance.value)} ETH`
                      : "0 ETH"
                }</p>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.walletInfo}>
            <p>Please connect your wallet using the button above to view your ETH balances across Base networks</p>
          </div>
        )}

       </div>
       
    </div>
  );
}

