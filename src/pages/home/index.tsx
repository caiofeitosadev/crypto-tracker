import { Link } from 'react-router';
import styles from './home.module.css';
import { BsSearch } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { API_KEY } from '../../api_key';

export interface CoinProps {
  id: string;
  name: string;
  symbol: string;
  priceUsd: string;
  vwap24Hr: string;
  changePercent24Hr: string;
  rank: string;
  supply: string;
  maxSupply: string;
  marketCapUsd: string;
  volumeUsd24Hr: string;
  explorer: string;
  formatedPrice?: string;
  formatedMarket?: string;
  formatedVolume?: string;
}
interface DataProps {
  data: CoinProps[];
}

export function Home() {
  const [input, setInput] = useState('');
  const [coins, setCoins] = useState<CoinProps[]>([]);
  const [offset, setOffset] = useState(0);
  const [filteredCoins, setFilteredCoins] = useState<CoinProps[]>([]);

  useEffect(() => {
    async function getData() {
      const response = await fetch(
        `https://rest.coincap.io/v3/assets?limit=10&offset=${offset}&apiKey=${API_KEY}`,
      );
      const jsonData: DataProps = await response.json();

      const coinsData = jsonData.data;

      const price = Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      });

      const priceCompact = Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
      });

      const formatedResult = coinsData.map((item) => ({
        ...item,
        formatedPrice: price.format(Number(item.priceUsd)),
        formatedMarket: priceCompact.format(Number(item.marketCapUsd)),
        formatedVolume: priceCompact.format(Number(item.volumeUsd24Hr)),
      }));
      setCoins((prev) =>
        offset === 0 ? formatedResult : [...prev, ...formatedResult],
      );
    }
    getData();
  }, [offset]);

  useEffect(() => {
    function renderCoins() {
      if (!input) {
        setFilteredCoins(coins);
        return;
      }
      setFilteredCoins(
        coins.filter((item) =>
          item.name.toLowerCase().includes(input.toLowerCase()),
        ),
      );
    }
    renderCoins();
  }, [input, coins]);

  function handleGetMore() {
    if (offset === 0) {
      setOffset(10);
      return;
    }
    setOffset(offset + 10);
  }

  return (
    <main className={styles.container}>
      <form className={styles.form}>
        <input
          type="text"
          placeholder="Digite o nome da moeda. Ex: bitcoin"
          onChange={({ target }) => setInput(target.value)}
        />
        <button type="submit">
          <BsSearch size={30} color="#fff" />
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th scope="col">Moeda</th>
            <th scope="col">Valor de mercado</th>
            <th scope="col">Preço</th>
            <th scope="col">Volume</th>
            <th scope="col">Variação em 24h</th>
          </tr>
        </thead>
        <tbody id="tbody">
          {filteredCoins.map((item, index) => (
            <tr key={item.id + index} className={styles.tr}>
              <td className={styles.tdLabel} data-label="Moeda">
                <div className={styles.name}>
                  <img
                    className={styles.logo}
                    src={`https://assets.coincap.io/assets/icons/${item.symbol.toLowerCase()}@2x.png`}
                    alt=""
                  />
                  <Link to={`/detail/${item.id}`}>
                    <span>{item.name}</span> | {item.symbol}
                  </Link>
                </div>
              </td>

              <td className={styles.tdLabel} data-label="Valor de mercado">
                {item.formatedMarket}
              </td>

              <td className={styles.tdLabel} data-label="Preço">
                {item.formatedPrice}
              </td>

              <td className={styles.tdLabel} data-label="Volume">
                {item.formatedVolume}
              </td>

              <td
                className={
                  Number(item.changePercent24Hr) > 0
                    ? styles.tdProfit
                    : styles.tdLoss
                }
                data-label="Variação em 24h"
              >
                <span>{Number(item.changePercent24Hr).toFixed(3)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className={styles.buttonMore} onClick={handleGetMore}>
        Carregar mais
      </button>
    </main>
  );
}
