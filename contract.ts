import { Blockchain } from "@opnet/sdk";

export function onDeploy(): void {
  Blockchain.log("Pizza Day NFT project initialized on Bitcoin L1!");
}
