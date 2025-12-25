import Header from "./components/Header/Header.tsx";
import Main from "./pages/Main/Main.tsx";
import {useEffect, useState} from "react";
import {getCoins} from "./api/api.ts";

function App() {
  const [balance, setBalance] = useState(50000)
  const [coins, setCoins] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const data = await getCoins();
      setCoins(data)
    }
    fetchData()
  }, [])

  console.log(coins)

  return (
    <>
      <Header/>
      <Main coins={coins} balance={balance} setBalance={setBalance}/>
    </>
  )
}

export default App
