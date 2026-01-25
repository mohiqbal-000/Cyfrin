import {createWalletClient,custom,createPublicClient,parseEther,defineChain,formatEther} from "https://esm.sh/viem"
import { contractAddress ,abi   } from "./constants-js.js";


const connectButton = document.getElementById('ConnectButton');
const fundButton = document.getElementById('fundButton');
const ethAmountInput = document.getElementById('ethAmount')
const balanceButton = document.getElementById('balanceButton');
const withdrawButton = document.getElementById('WithdrawButton');
let walletClient ;
let publicClient ;
async function connect() {
    if(typeof window.ethereum !== 'undefined'){
       walletClient =  createWalletClient({
            transport: custom(window.ethereum)
                })
               await walletClient.requestAddresses()
                connectButton.innerHTML = 'Connected';
    }else{
        connectButton.innerHTML = 'Please install Metamask';
    }
}
async function getCurrentChain(client) {
  const chainId = await client.getChainId()
  const currentChain = defineChain({
    id: chainId,
    name: "Custom Chain",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: ["http://localhost:8545"],
      },
    },
  })
  return currentChain
}

   async function fund(){
    const ethAmount = ethAmountInput.value
    console.log(`Funding with ${ethAmount}...`)
     if(typeof window.ethereum !== 'undefined'){
       walletClient =  createWalletClient({
            transport: custom(window.ethereum)
                })
        const [connectedAccount] = await walletClient.requestAddresses()
        const currentChain = await getCurrentChain(walletClient)
                publicClient = createPublicClient({
        transport: custom(window.ethereum)
                })
                await publicClient.simulateContract({
                  address: contractAddress,
                    abi:abi,
                    functionName: 'fund',
                   account:connectedAccount,
                    chain:currentChain,
                    value:parseEther(ethAmount),

    })
    const {request} = await publicClient.writeContract(request)
    
}
    else{
        connectButton.innerHTML = 'Please install Metamask';
    }

    }
    async function getBalance(){
      if(typeof window.ethereum !== 'undefined'){
        publicClient =  createPublicClient({
            transport: custom(window.ethereum)
                })
                const balance = await publicClient.getBalance({
                  address:contractAddress
                })
                console.log(formatEther(balance))
              }
            }

   async function withdraw() {
  console.log(`Withdrawing...`)

  if (typeof window.ethereum !== "undefined") {
    try {
      walletClient = createWalletClient({
        transport: custom(window.ethereum),
      })
      publicClient = createPublicClient({
        transport: custom(window.ethereum),
      })
      const [account] = await walletClient.requestAddresses()
      const currentChain = await getCurrentChain(walletClient)

      console.log("Processing transaction...")
      const { request } = await publicClient.simulateContract({
        account,
        address: contractAddress,
        abi,
        functionName: "withdraw",
        chain: currentChain,
      })
      const hash = await walletClient.writeContract(request)
      console.log("Transaction processed: ", hash)
    } catch (error) {
      console.log(error)
    }
  } else {
    withdrawButton.innerHTML = "Please install MetaMask"
  }
}
 
        
connectButton.onclick = connect
fundButton.onclick= fund
balanceButton.onclick = getBalance
withdrawButton.onclick = withdraw